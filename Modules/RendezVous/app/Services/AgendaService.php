<?php

declare(strict_types=1);

namespace Modules\RendezVous\Services;

use Carbon\CarbonImmutable;
use Illuminate\Database\QueryException;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Modules\RendezVous\Exceptions\RefusRendezVous;
use Modules\RendezVous\Models\Creneau;
use Modules\RendezVous\Models\Reservation;

/**
 * Créneaux et réservations : toute la logique du module passe ici.
 */
final class AgendaService
{
    /** Code PostgreSQL d'une contrainte d'exclusion violée (chevauchement). */
    private const VIOLATION_EXCLUSION = '23P01';

    /** Code PostgreSQL d'une contrainte d'unicité violée (créneau déjà réservé). */
    private const VIOLATION_UNICITE = '23505';

    public function fuseau(): string
    {
        return (string) config('rendezvous.fuseau');
    }

    /**
     * Créneaux libres et à venir d'une société, proposant ce type, entre deux dates
     * (AAAA-MM-JJ, incluses, lues dans le fuseau de l'agence).
     *
     * @return Collection<int, Creneau>
     */
    public function creneauxLibres(int $companyId, string $type, string $du, string $au): Collection
    {
        $debut = CarbonImmutable::parse($du, $this->fuseau())->startOfDay();
        $fin = CarbonImmutable::parse($au, $this->fuseau())->endOfDay();
        $maintenant = CarbonImmutable::now();

        return Creneau::query()
            ->deLaSociete($companyId)
            ->libres()
            ->whereJsonContains('types', $type)
            ->where('debut', '>', $maintenant->max($debut))
            ->where('debut', '<=', $fin)
            ->orderBy('debut')
            ->get();
    }

    /**
     * Créneaux d'une société sur une période, avec leur réservation éventuelle.
     *
     * @return Collection<int, Creneau>
     */
    public function creneauxDeLaPeriode(int $companyId, string $du, string $au): Collection
    {
        return Creneau::query()
            ->deLaSociete($companyId)
            ->with('reservation')
            ->where('debut', '>=', CarbonImmutable::parse($du, $this->fuseau())->startOfDay())
            ->where('debut', '<=', CarbonImmutable::parse($au, $this->fuseau())->endOfDay())
            ->orderBy('debut')
            ->get();
    }

    /**
     * Ouvre un créneau. `debut` est une date et heure locale (AAAA-MM-JJTHH:MM).
     *
     * @param  list<string>  $types
     */
    public function creerCreneau(int $companyId, string $debut, int $dureeMinutes, array $types): Creneau
    {
        $debutLocal = CarbonImmutable::parse($debut, $this->fuseau());
        $finLocale = $debutLocal->addMinutes($dureeMinutes);

        if ($debutLocal->lessThanOrEqualTo(CarbonImmutable::now())) {
            throw RefusRendezVous::creneauPasse();
        }

        $chevauche = Creneau::query()
            ->deLaSociete($companyId)
            ->where('debut', '<', $finLocale)
            ->where('fin', '>', $debutLocal)
            ->exists();

        if ($chevauche) {
            throw RefusRendezVous::chevauchement();
        }

        try {
            // Transaction (ou point de sauvegarde) : une violation laisse la connexion utilisable.
            return DB::transaction(fn (): Creneau => Creneau::query()->create([
                'company_id' => $companyId,
                'debut' => $debutLocal->utc(),
                'fin' => $finLocale->utc(),
                'types' => array_values(array_unique($types)),
            ]));
        } catch (QueryException $exception) {
            if ($exception->getCode() === self::VIOLATION_EXCLUSION) {
                throw RefusRendezVous::chevauchement();
            }

            throw $exception;
        }
    }

    public function supprimerCreneau(int $companyId, string $publicId): void
    {
        $creneau = Creneau::query()->deLaSociete($companyId)->where('public_id', $publicId)->firstOrFail();

        if ($creneau->reservation()->exists()) {
            throw RefusRendezVous::creneauReserve();
        }

        $creneau->delete();
    }

    /**
     * Réserve un créneau pour un visiteur du site.
     *
     * @param  array{creneau: string, type: string, nom: string, email: string, telephone: string, message?: string|null}  $donnees
     */
    public function reserver(int $companyId, array $donnees): Reservation
    {
        $creneau = Creneau::query()->deLaSociete($companyId)->where('public_id', $donnees['creneau'])->first();

        if ($creneau === null) {
            throw RefusRendezVous::creneauInconnu();
        }

        if (! in_array($donnees['type'], $creneau->types, true)) {
            throw RefusRendezVous::typeNonPropose();
        }

        if ($creneau->debut->lessThanOrEqualTo(CarbonImmutable::now()) || $creneau->reservation()->exists()) {
            throw RefusRendezVous::creneauIndisponible();
        }

        try {
            $reservation = DB::transaction(fn (): Reservation => Reservation::query()->create([
                'company_id' => $companyId,
                'creneau_id' => $creneau->id,
                'type' => $donnees['type'],
                'nom' => $donnees['nom'],
                'email' => $donnees['email'],
                'telephone' => $donnees['telephone'],
                'message' => $donnees['message'] ?? null,
                'consentement_le' => CarbonImmutable::now(),
            ]));
        } catch (QueryException $exception) {
            // Deux visiteurs au même instant : l'index unique tranche, le second reçoit un 409.
            if ($exception->getCode() === self::VIOLATION_UNICITE) {
                throw RefusRendezVous::creneauIndisponible();
            }

            throw $exception;
        }

        return $reservation->setRelation('creneau', $creneau);
    }

    /** Date au format du contrat : ISO 8601 avec le décalage du fuseau de l'agence. */
    public function iso(CarbonImmutable $date): string
    {
        return $date->setTimezone($this->fuseau())->toIso8601String();
    }
}
