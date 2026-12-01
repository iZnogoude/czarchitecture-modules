<?php

declare(strict_types=1);

namespace Modules\RendezVous\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

/**
 * Réservation d'un créneau par un visiteur du site.
 *
 * @property int $id
 * @property string $public_id
 * @property int $company_id
 * @property int $creneau_id
 * @property string $type
 * @property string $nom
 * @property string $email
 * @property string $telephone
 * @property string|null $message
 * @property \Illuminate\Support\Carbon $consentement_le
 * @property \Carbon\CarbonImmutable|null $annulee_le
 * @property string|null $annulee_par
 * @property \Carbon\CarbonImmutable|null $rappel_envoye_le
 */
class Reservation extends Model
{
    protected $table = 'rdv_reservations';

    /** Dates écrites et relues avec leur décalage : le cœur change le fuseau PHP selon la société. */
    protected $dateFormat = 'Y-m-d H:i:sP';

    protected $fillable = ['company_id', 'creneau_id', 'type', 'nom', 'email', 'telephone', 'message', 'consentement_le'];

    protected function casts(): array
    {
        return [
            'consentement_le' => 'immutable_datetime',
            'annulee_le' => 'immutable_datetime',
            'rappel_envoye_le' => 'immutable_datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Reservation $reservation): void {
            $reservation->public_id ??= 'r_'.Str::lower((string) Str::ulid());
        });
    }

    public function creneau(): BelongsTo
    {
        return $this->belongsTo(Creneau::class, 'creneau_id');
    }
}
