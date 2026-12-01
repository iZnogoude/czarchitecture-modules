<?php

declare(strict_types=1);

namespace Modules\RendezVous\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

/**
 * Plage horaire que l'architecte ouvre à la réservation, pour un ou plusieurs types.
 *
 * @property int $id
 * @property string $public_id
 * @property int $company_id
 * @property \Illuminate\Support\Carbon $debut
 * @property \Illuminate\Support\Carbon $fin
 * @property list<string> $types
 */
class Creneau extends Model
{
    protected $table = 'rdv_creneaux';

    /** Dates écrites et relues avec leur décalage : le cœur change le fuseau PHP selon la société. */
    protected $dateFormat = 'Y-m-d H:i:sP';

    protected $fillable = ['company_id', 'debut', 'fin', 'types'];

    protected function casts(): array
    {
        return [
            'debut' => 'immutable_datetime',
            'fin' => 'immutable_datetime',
            'types' => 'array',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Creneau $creneau): void {
            $creneau->public_id ??= 'c_'.Str::lower((string) Str::ulid());
        });
    }

    /** La réservation en cours (non annulée), s'il y en a une. */
    public function reservation(): HasOne
    {
        return $this->hasOne(Reservation::class, 'creneau_id')->whereNull('annulee_le');
    }

    /** @param  Builder<Creneau>  $query */
    public function scopeDeLaSociete(Builder $query, int $companyId): void
    {
        $query->where('company_id', $companyId);
    }

    /** Créneaux sans réservation en cours. @param  Builder<Creneau>  $query */
    public function scopeLibres(Builder $query): void
    {
        $query->whereDoesntHave('reservation');
    }
}
