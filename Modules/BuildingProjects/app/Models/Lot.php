<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * The part of a project given to one contractor.
 *
 * @property int $id
 * @property int $project_id
 * @property int $contractor_id
 * @property string $label
 */
class Lot extends Model
{
    protected $table = 'bpr_lots';

    protected $fillable = ['contractor_id', 'label'];

    /** @return BelongsTo<Contractor, $this> */
    public function contractor(): BelongsTo
    {
        return $this->belongsTo(Contractor::class);
    }

    /** @return BelongsTo<Project, $this> */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }
}
