<?php

/* Rules of a circuit, in memory: no database here. */

use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Services\Circuit;
use Tests\TestCase;

uses(TestCase::class);

/** Steps written "label:actor:action"; ids follow the order, as saved ones would have. */
function circuit(string ...$steps): Circuit
{
    return numbered(Circuit::start(array_map(function (string $s): TypeStep {
        [$label, $actor, $action] = explode(':', $s);

        return new TypeStep(['label' => $label, 'actor' => $actor, 'action' => $action]);
    }, $steps), ['version' => 1]));
}

function numbered(Circuit $circuit): Circuit
{
    $next = max([0, ...array_map(fn ($s) => (int) $s->id, $circuit->steps())]);
    foreach ($circuit->steps() as $step) {
        $step->id ??= ++$next;
    }

    return $circuit;
}

/** "label round state" of every step. */
function trace(Circuit $circuit): array
{
    return array_map(fn ($s) => "{$s->label} {$s->round} {$s->state}", $circuit->steps());
}

function quote(): Circuit
{
    return circuit('deposit:contractor:deposit', 'review:office:decision', 'approval:customer:decision', 'send:office:task');
}

it('counts the upload as the first deposit, then follows the steps to the end', function () {
    $c = quote();
    expect(trace($c))->toBe(['deposit 1 done', 'review 1 current', 'approval 1 waiting', 'send 1 waiting']);

    foreach ([2, 3, 4] as $id) {
        $c->complete($id, []);
    }
    expect($c->state())->toBe('done')->and($c->current())->toBeNull();
});

it('only files a document without steps, and waits for a first step that is no deposit', function () {
    expect(circuit()->state())->toBe('filed');
    expect(trace(circuit('review:office:decision')))->toBe(['review 1 current']);
    expect(circuit('deposit:office:deposit')->state())->toBe('done');
});

it('refuses, then asks everything again in a second round', function () {
    $c = quote();
    $c->complete(2, []);
    $c->refuse(3, ['comment' => 'Too much']);
    expect($c->state())->toBe('refused')->and($c->current())->toBeNull();

    $c->restart();
    expect(trace($c))->toBe([
        'deposit 1 done', 'review 1 done', 'approval 1 refused',
        'deposit 2 current', 'review 2 waiting', 'approval 2 waiting', 'send 2 waiting',
    ]);
    expect($c->steps()[2]->comment)->toBe('Too much')->and($c->steps()[5]->comment)->toBeNull();

    $c->newVersion(['version' => 2]);
    expect($c->current()->label)->toBe('review')->and($c->steps()[3]->version)->toBe(2);
});

it('asks again what was accepted when a new version arrives unasked', function () {
    $c = quote();
    $c->complete(2, []);
    $c->newVersion(['version' => 2]);

    expect(trace($c))->toBe([
        'deposit 1 done', 'review 1 done', 'approval 1 replaced',
        'deposit 2 done', 'review 2 current', 'approval 2 waiting', 'send 2 waiting',
    ]);

    numbered($c)->refuse($c->current()->id, []); // a third round starts from the second only
    $c->restart();
    expect(array_slice(trace($c), 5))->toBe(['deposit 3 current', 'review 3 waiting', 'approval 3 waiting', 'send 3 waiting']);
});

it('adds a deposit to a new round when the circuit had none', function () {
    $c = circuit('review:office:decision');
    $c->refuse(1, []);
    $c->restart();

    expect($c->current()->action)->toBe('deposit')->and($c->steps())->toHaveCount(3);
});

it('inserts, changes and removes open steps only', function () {
    $c = quote();
    $c->insert(new DocumentStep(['label' => 'advice', 'actor' => 'office', 'action' => 'task']), 2);
    $c->insert(new DocumentStep(['label' => 'archive', 'actor' => 'office', 'action' => 'task']), null);
    expect(trace($c))->toBe(['deposit 1 done', 'advice 1 current', 'review 1 waiting', 'approval 1 waiting', 'send 1 waiting', 'archive 1 waiting']);
    expect($c->steps()[2]->started_on)->toBeNull();

    numbered($c)->remove($c->current()->id);
    expect($c->current()->label)->toBe('review');
    $c->change(3, ['label' => 'consent']);
    expect($c->steps()[2]->label)->toBe('consent');

    foreach ([fn () => $c->remove(1), fn () => $c->change(1, []), fn () => $c->insert(new DocumentStep, 1), fn () => $c->remove(99)] as $locked) {
        expect($locked)->toThrow(DomainException::class, 'step_locked');
    }
});

it('ends when its last open step is removed', function () {
    $c = circuit('deposit:office:deposit', 'review:office:decision');
    $c->remove(2);
    expect($c->state())->toBe('done');
});

it('refuses what the state does not allow', function (Closure $try, string $code) {
    expect(fn () => $try(quote()))->toThrow(DomainException::class, $code);
})->with([
    'not this step' => [fn (Circuit $c) => $c->complete(3, []), 'not_current'],
    'accept twice' => [function (Circuit $c) {
        $c->complete(2, []);
        $c->complete(2, []);
    }, 'not_current'],
    'refuse a task' => [function (Circuit $c) {
        $c->complete(2, []);
        $c->complete(3, []);
        $c->refuse(4, []);
    }, 'not_a_decision'],
    'accept a deposit' => [function (Circuit $c) {
        $c->refuse(2, []);
        $c->restart();
        numbered($c)->complete($c->current()->id, []);
    }, 'version_expected'],
    'restart without refusal' => [fn (Circuit $c) => $c->restart(), 'not_refused'],
    'version once refused' => [function (Circuit $c) {
        $c->refuse(2, []);
        $c->newVersion([]);
    }, 'not_running'],
    'step once refused' => [function (Circuit $c) {
        $c->refuse(2, []);
        $c->remove(3);
    }, 'not_running'],
    'drop twice' => [function (Circuit $c) {
        $c->drop();
        $c->drop();
    }, 'not_running'],
]);

it('drops a document and keeps what was done', function () {
    $c = quote();
    $c->drop();
    expect($c->state())->toBe('dropped')->and(trace($c))->toBe(['deposit 1 done', 'review 1 skipped', 'approval 1 skipped', 'send 1 skipped']);
});
