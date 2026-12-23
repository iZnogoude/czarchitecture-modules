<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Links a customer of the host to the contractors working for them.
 *
 * @property int $id
 * @property int $company_id
 * @property int $customer_id
 * @property string $customer_name
 * @property string $name
 * @property string|null $address
 * @property string $phase
 * @property CarbonImmutable|null $starts_on
 * @property CarbonImmutable|null $archived_at
 */
class Project extends Model
{
    public const PHASES = ['design', 'tender', 'works', 'handover', 'closed'];

    protected $table = 'bpr_projects';

    protected $fillable = ['company_id', 'customer_id', 'customer_name', 'name', 'address', 'phase', 'starts_on'];

    protected function casts(): array
    {
        return ['customer_id' => 'integer', 'starts_on' => 'immutable_date', 'archived_at' => 'immutable_datetime'];
    }

    /** @return HasMany<Lot, $this> */
    public function lots(): HasMany
    {
        return $this->hasMany(Lot::class)->orderBy('id');
    }
}
