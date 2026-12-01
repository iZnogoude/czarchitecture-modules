<?php

declare(strict_types=1);

namespace Modules\Evenements\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

/**
 * Événement du journal, en attente d'envoi à n8n ou déjà livré.
 *
 * @property int $id
 * @property string $public_id
 * @property int $company_id
 * @property string $type
 * @property array<string, mixed> $donnees
 * @property \Carbon\CarbonImmutable|null $livre_le
 * @property int $tentatives
 * @property \Carbon\CarbonImmutable $prochain_essai
 * @property string|null $derniere_erreur
 * @property \Illuminate\Support\Carbon $created_at
 */
class Evenement extends Model
{
    protected $table = 'cz_evenements';

    /** Dates écrites et relues avec leur décalage : le cœur change le fuseau PHP selon la société. */
    protected $dateFormat = 'Y-m-d H:i:sP';

    protected $fillable = ['company_id', 'type', 'donnees', 'prochain_essai'];

    protected function casts(): array
    {
        return [
            'donnees' => 'array',
            'livre_le' => 'immutable_datetime',
            'prochain_essai' => 'immutable_datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Evenement $evenement): void {
            $evenement->public_id ??= 'e_'.Str::lower((string) Str::ulid());
        });
    }
}
