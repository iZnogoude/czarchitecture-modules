<?php

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A step of one document. Once decided it is evidence and no longer changes.
 *
 * @property int $id
 * @property int $position
 * @property int $round
 * @property string $label
 * @property string $actor
 * @property int|null $actor_type_id
 * @property string $action
 * @property int|null $days
 * @property string $state waiting | current | done | refused | replaced | skipped
 * @property CarbonImmutable|null $started_on
 * @property CarbonImmutable|null $decided_at
 * @property string|null $decided_by
 * @property int|null $version
 * @property string|null $channel
 * @property string|null $comment
 * @property string|null $proof_name
 * @property string|null $proof_path
 * @property int|null $customer_id the customer who answered from the portal
 * @property CarbonImmutable|null $notified_at
 * @property bool $notice_failed
 * @property string|null $request what the office asks the contractor for
 * @property Option|null $actorType
 */
class DocumentStep extends Model
{
    /** Channels a member may record; an answer given in the portal is 'portal'. */
    public const CHANNELS = ['email', 'letter', 'phone', 'in_person'];

    protected $table = 'bpr_document_steps';

    protected $fillable = [
        'position', 'round', ...TypeStep::FIELDS, 'state', 'started_on',
        'decided_at', 'decided_by', 'version', 'channel', 'comment', 'proof_name', 'proof_path',
        'customer_id', 'notified_at', 'notice_failed', 'request',
    ];

    protected function casts(): array
    {
        return ['round' => 'integer', 'started_on' => 'immutable_date', 'decided_at' => 'immutable_datetime', 'version' => 'integer', 'customer_id' => 'integer', 'notified_at' => 'immutable_datetime', 'notice_failed' => 'boolean'];
    }

    /** @return BelongsTo<Document, $this> */
    public function document(): BelongsTo
    {
        return $this->belongsTo(Document::class);
    }

    /** @return BelongsTo<Option, $this> */
    public function actorType(): BelongsTo
    {
        return $this->belongsTo(Option::class, 'actor_type_id');
    }

    public function isOpen(): bool
    {
        return in_array($this->state, ['waiting', 'current'], true);
    }

    /** Answered by the customer themselves, in the portal. Files they bring are deposited by the office. */
    public function isForCustomer(): bool
    {
        return $this->actor === 'customer' && $this->action !== 'deposit';
    }

    public function isForContractor(): bool
    {
        return $this->actor === 'contractor';
    }

    /** The office hands its approval to the contractor, who reads the step's name and comment. */
    public function isHandover(): bool
    {
        return $this->action === 'handover';
    }

    /** Last day to act, once it is this step's turn. */
    public function dueOn(): ?CarbonImmutable
    {
        return $this->state === 'current' && $this->days !== null ? $this->started_on?->addDays($this->days) : null;
    }
}
