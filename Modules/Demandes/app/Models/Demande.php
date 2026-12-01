<?php

declare(strict_types=1);

namespace Modules\Demandes\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Demande reçue du site : questionnaire de découverte ou message court.
 *
 * @property int $id
 * @property string $public_id
 * @property int $company_id
 * @property string $source
 * @property string|null $parcours
 * @property array<string, mixed> $reponses
 * @property string $nom
 * @property string|null $prenom
 * @property string $email
 * @property string $telephone
 * @property \Carbon\CarbonImmutable $consentement_le
 * @property \Carbon\CarbonImmutable|null $lue_le
 * @property \Illuminate\Support\Carbon $created_at
 */
class Demande extends Model
{
    protected $table = 'dem_demandes';

    /** Dates écrites et relues avec leur décalage : le cœur change le fuseau PHP selon la société. */
    protected $dateFormat = 'Y-m-d H:i:sP';

    protected $fillable = ['company_id', 'source', 'parcours', 'reponses', 'nom', 'prenom', 'email', 'telephone', 'consentement_le'];

    protected function casts(): array
    {
        return [
            'reponses' => 'array',
            'consentement_le' => 'immutable_datetime',
            'lue_le' => 'immutable_datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Demande $demande): void {
            $demande->public_id ??= 'd_'.Str::lower((string) Str::ulid());
        });
    }
}
