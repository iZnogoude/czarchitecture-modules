<?php

namespace Modules\BuildingProjects\Services;

use DomainException;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\TypeStep;

/**
 * Rules of a document's circuit: whose turn it is and what may still change. Works on
 * the steps in memory and never touches the database. A refused action throws a
 * DomainException whose message is the error code of the API.
 *
 * At most one step is current. A refusal, or a new version, starts a new round: the
 * steps of the previous one stay as they were.
 */
final class Circuit
{
    /**
     * @param  list<DocumentStep>  $steps
     */
    public function __construct(private array $steps, private string $state) {}

    /**
     * Circuit of a new document. The upload that creates it counts as its first step
     * when that step is a deposit.
     *
     * @param  iterable<TypeStep>  $model
     * @param  array<string, mixed>  $decision
     */
    public static function start(iterable $model, array $decision): self
    {
        $steps = [];
        foreach ($model as $step) {
            $steps[] = new DocumentStep([...$step->only(TypeStep::FIELDS), 'round' => 1, 'state' => 'waiting']);
        }
        if ($steps === []) {
            return new self([], 'filed');
        }

        $circuit = new self($steps, 'running');
        if ($steps[0]->action === 'deposit') {
            $steps[0]->fill([...$decision, 'state' => 'done']);
        }
        $circuit->advance();

        return $circuit;
    }

    /** @return list<DocumentStep> */
    public function steps(): array
    {
        return $this->steps;
    }

    public function state(): string
    {
        return $this->state;
    }

    public function current(): ?DocumentStep
    {
        foreach ($this->steps as $step) {
            if ($step->state === 'current') {
                return $step;
            }
        }

        return null;
    }

    /** @param  array<string, mixed>  $decision */
    public function complete(int $stepId, array $decision): DocumentStep
    {
        $step = $this->currentOrFail($stepId);
        if ($step->action === 'deposit') {
            throw new DomainException('version_expected');
        }
        $step->fill([...$decision, 'state' => 'done']);
        $this->advance();

        return $step;
    }

    /** @param  array<string, mixed>  $decision */
    public function refuse(int $stepId, array $decision): DocumentStep
    {
        $step = $this->currentOrFail($stepId);
        if ($step->action !== 'decision') {
            throw new DomainException('not_a_decision');
        }
        $step->fill([...$decision, 'state' => 'refused']);
        $this->state = 'refused';

        return $step;
    }

    /**
     * After a refusal: back to a deposit, then everything asked so far is asked again.
     * Gives the step now waited for.
     */
    public function restart(): ?DocumentStep
    {
        if ($this->state !== 'refused') {
            throw new DomainException('not_refused');
        }
        $this->newRound();

        return $this->current();
    }

    /**
     * A new file. What was accepted concerned the previous one, so it is asked again,
     * unless this file is the very step being waited for.
     *
     * @param  array<string, mixed>  $decision
     */
    public function newVersion(array $decision): void
    {
        if ($this->state === 'filed') {
            return;
        }
        if ($this->state !== 'running') {
            throw new DomainException('not_running');
        }
        if ($this->current()?->action !== 'deposit') {
            $this->newRound();
        }
        $this->current()?->fill([...$decision, 'state' => 'done']);
        $this->advance();
    }

    /** Before the given open step, or last. */
    public function insert(DocumentStep $step, ?int $before): void
    {
        $this->mustRun();
        $at = $before === null ? count($this->steps) : $this->openIndex($before);
        $step->fill(['round' => $this->lastRound(), 'state' => 'waiting']);

        $next = $this->steps[$at] ?? null;
        if ($next?->state === 'current') {
            $next->fill(['state' => 'waiting', 'started_on' => null]);
            $this->begin($step);
        }
        array_splice($this->steps, $at, 0, [$step]);
    }

    /** @param  array<string, mixed>  $fields */
    public function change(int $stepId, array $fields): void
    {
        $this->mustRun();
        $step = $this->steps[$this->openIndex($stepId)]->fill($fields);
        if ($step->isDirty('actor')) {
            $step->fill(['notified_at' => null, 'notice_failed' => false]);
        }
    }

    public function remove(int $stepId): DocumentStep
    {
        $this->mustRun();
        [$step] = array_splice($this->steps, $this->openIndex($stepId), 1);
        if ($step->state === 'current') {
            $this->advance();
        }

        return $step;
    }

    public function drop(): void
    {
        if (in_array($this->state, ['done', 'dropped'], true)) {
            throw new DomainException('not_running');
        }
        foreach ($this->steps as $step) {
            if ($step->isOpen()) {
                $step->state = 'skipped';
            }
        }
        $this->state = 'dropped';
    }

    private function newRound(): void
    {
        $round = $this->lastRound();
        $at = 0;
        foreach ($this->steps as $i => $step) {
            if (in_array($step->state, ['current', 'refused'], true) && $step->round === $round) {
                $at = $i;
            }
        }

        $again = array_values(array_filter(array_slice($this->steps, 0, $at + 1), fn (DocumentStep $s): bool => $s->round === $round));
        if ($again[0]->action !== 'deposit') {
            array_unshift($again, new DocumentStep(['label' => trans('buildingprojects::defaults.new_version'), 'actor' => 'office', 'action' => 'deposit']));
        }
        if ($this->steps[$at]->state === 'current') {
            $this->steps[$at]->state = 'replaced';
        }
        foreach (array_slice($this->steps, $at + 1) as $later) {
            $later->round = $round + 1;
        }
        array_splice($this->steps, $at + 1, 0, array_map(
            fn (DocumentStep $s): DocumentStep => new DocumentStep([...$s->only(TypeStep::FIELDS), 'round' => $round + 1, 'state' => 'waiting']), $again,
        ));
        $this->state = 'running';
        $this->advance();
    }

    private function advance(): void
    {
        foreach ($this->steps as $step) {
            if ($step->state === 'waiting') {
                $this->begin($step);

                return;
            }
        }
        $this->state = 'done';
    }

    private function begin(DocumentStep $step): void
    {
        $step->fill(['state' => 'current', 'started_on' => today()->toDateString(), 'notified_at' => null, 'notice_failed' => false]);
    }

    private function lastRound(): int
    {
        return max(array_map(fn (DocumentStep $s): int => $s->round, $this->steps));
    }

    private function mustRun(): void
    {
        if ($this->state !== 'running') {
            throw new DomainException('not_running');
        }
    }

    private function currentOrFail(int $id): DocumentStep
    {
        $step = $this->current();
        if ($step === null || $step->id !== $id) {
            throw new DomainException('not_current');
        }

        return $step;
    }

    private function openIndex(int $id): int
    {
        foreach ($this->steps as $i => $step) {
            if ($step->id === $id && $step->isOpen()) {
                return $i;
            }
        }

        throw new DomainException('step_locked');
    }
}
