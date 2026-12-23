<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * A company working on projects. Not a supplier: its invoices are paid by the
 * customer, so it must stay out of the company's own purchases.
 *
 * @property int $id
 * @property int $company_id
 * @property string $name
 * @property string|null $registration_number
 * @property string|null $address
 * @property string|null $insurer
 * @property string|null $insurance_policy
 * @property CarbonImmutable|null $insurance_until
 * @property string|null $note
 * @property CarbonImmutable|null $archived_at
 */
class Contractor extends Model
{
    protected $table = 'bpr_contractors';

    protected $fillable = [
        'company_id', 'name', 'type_id', 'trade_id', 'registration_number', 'address',
        'insurer', 'insurance_policy', 'insurance_until', 'note',
    ];

    protected function casts(): array
    {
        return ['insurance_until' => 'immutable_date', 'archived_at' => 'immutable_datetime'];
    }

    /** @return BelongsTo<Option, $this> */
    public function type(): BelongsTo
    {
        return $this->belongsTo(Option::class);
    }

    /** @return BelongsTo<Option, $this> */
    public function trade(): BelongsTo
    {
        return $this->belongsTo(Option::class);
    }

    /** @return HasMany<Contact, $this> */
    public function contacts(): HasMany
    {
        return $this->hasMany(Contact::class)->orderBy('position')->orderBy('id');
    }

    /** @return HasMany<Lot, $this> */
    public function lots(): HasMany
    {
        return $this->hasMany(Lot::class)->orderBy('id');
    }

    /** missing | expired | expiring | valid. The end date itself is still covered. */
    public function insuranceStatus(): string
    {
        if ($this->insurance_until === null) {
            return 'missing';
        }

        $today = today()->toDateString();
        $limit = today()->addDays((int) config('buildingprojects.insurance_warning_days'))->toDateString();
        $until = $this->insurance_until->toDateString();

        return match (true) {
            $until < $today => 'expired',
            $until <= $limit => 'expiring',
            default => 'valid',
        };
    }
}
