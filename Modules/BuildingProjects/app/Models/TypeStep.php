<?php

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A usual step of a type of document.
 *
 * @property string $label
 * @property string $actor
 * @property int|null $actor_type_id
 * @property string $action
 * @property int|null $days
 * @property Option|null $actorType
 */
class TypeStep extends Model
{
    /** `type`: any contractor type of the company's list, named by `actor_type_id`. */
    public const ACTORS = ['office', 'customer', 'contractor', 'type'];

    /**
     * `deposit` uploads a version, `decision` accepts or refuses, `task` is simply done,
     * `handover` gives the approval to the contractor.
     */
    public const ACTIONS = ['deposit', 'decision', 'task', 'handover'];

    public const FIELDS = ['label', 'actor', 'actor_type_id', 'action', 'days'];

    protected $table = 'bpr_type_steps';

    protected $fillable = ['position', ...self::FIELDS];

    public $timestamps = false;

    /** @return BelongsTo<Option, $this> */
    public function actorType(): BelongsTo
    {
        return $this->belongsTo(Option::class, 'actor_type_id');
    }
}
