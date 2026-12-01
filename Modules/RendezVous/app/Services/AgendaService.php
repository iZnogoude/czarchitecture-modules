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

    public function __construct(
        private readonly Notifications $notifications,
        private readonly LiensReservation $liens,
    ) {}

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

        // Les réservations annulées du créneau partent avec lui.
        DB::transaction(function () use ($creneau): void {
            Reservation::query()->where('creneau_id', $creneau->id)->whereNotNull('annulee_le')->delete();
            $creneau->delete();
        });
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
            // La réservation et son événement (e-mails) sont enregistrés ensemble.
            $reservation = DB::transaction(function () use ($companyId, $creneau, $donnees): Reservation {
                $reservation = Reservation::query()->create([
                    'company_id' => $companyId,
                    'creneau_id' => $creneau->id,
                    'type' => $donnees['type'],
                    'nom' => $donnees['nom'],
                    'email' => $donnees['email'],
                    'telephone' => $donnees['telephone'],
                    'message' => $donnees['message'] ?? null,
                    'consentement_le' => CarbonImmutable::now(),
                ])->setRelation('creneau', $creneau);

                $this->notifications->reserve($reservation);

                return $reservation;
            });
        } catch (QueryException $exception) {
            // Deux visiteurs au même instant : l'index unique tranche, le second reçoit un 409.
            if ($exception->getCode() === self::VIOLATION_UNICITE) {
                throw RefusRendezVous::creneauIndisponible();
            }

            throw $exception;
        }

        return $reservation;
    }

    /**
     * Réservation désignée par un lien d'annulation : identifiant public et jeton signé.
     * Inconnue ou jeton faux : même refus, pour ne rien révéler.
     */
    public function reservationDuLien(int $companyId, string $publicId, string $jeton): Reservation
    {
        $reservation = Reservation::query()->with('creneau')
            ->where('company_id', $companyId)->where('public_id', $publicId)->first();

        if ($reservation === null || ! $this->liens->valide($reservation, $jeton)) {
            throw RefusRendezVous::reservationIntrouvable();
        }

        return $reservation;
    }

    public function annulable(Reservation $reservation): bool
    {
        return $reservation->annulee_le === null && $reservation->creneau->debut->greaterThan(CarbonImmutable::now());
    }

    /**
     * Annule une réservation (par le visiteur via son lien, ou par l'agence). Le
     * créneau redevient libre ; l'événement prévient l'autre partie.
     *
     * @param  'visiteur'|'agence'  $par
     */
    public function annuler(Reservation $reservation, string $par): Reservation
    {
        return DB::transaction(function () use ($reservation, $par): Reservation {
            // Verrou : deux annulations simultanées ne produisent qu'un seul événement.
            $actuelle = Reservation::query()->whereKey($reservation->id)->lockForUpdate()->firstOrFail()
                ->setRelation('creneau', $reservation->creneau);

            if ($actuelle->annulee_le !== null) {
                throw RefusRendezVous::dejaAnnule();
            }

            if (! $this->annulable($actuelle)) {
                throw RefusRendezVous::tropTardPourAnnuler();
            }

            $actuelle->annulee_le = CarbonImmutable::now();
            $actuelle->annulee_par = $par;
            $actuelle->save();

            $this->notifications->annule($actuelle, $par);

            return $actuelle;
        });
    }

    /** Réservation active ou annulée d'une société, pour l'écran de l'agence. */
    public function reservationDeLaSociete(int $companyId, string $publicId): Reservation
    {
        return Reservation::query()->with('creneau')
            ->where('company_id', $companyId)->where('public_id', $publicId)->firstOrFail();
    }

    /**
     * Note les rappels dus : rendez-vous non annulés commençant dans le délai réglé.
     * Une réservation faite dans ce délai n'en reçoit pas (sa confirmation est récente).
     * Sans délai réglé, rien. Rend le nombre de rappels notés.
     */
    public function noterRappels(): int
    {
        $heures = config('rendezvous.rappel_heures');
        if ($heures === null) {
            return 0;
        }

        $maintenant = CarbonImmutable::now();
        $nombre = 0;

        $candidates = Reservation::query()
            ->select('rdv_reservations.*')
            ->join('rdv_creneaux', 'rdv_creneaux.id', '=', 'rdv_reservations.creneau_id')
            ->whereNull('rdv_reservations.annulee_le')
            ->whereNull('rdv_reservations.rappel_envoye_le')
            ->where('rdv_creneaux.debut', '>', $maintenant)
            ->where('rdv_creneaux.debut', '<=', $maintenant->addHours((int) $heures))
            ->whereRaw('rdv_reservations.created_at <= rdv_creneaux.debut - make_interval(hours => ?)', [(int) $heures])
            ->pluck('rdv_reservations.id');

        foreach ($candidates as $id) {
            $nombre += DB::transaction(function () use ($id): int {
                $reservation = Reservation::query()->with('creneau')->whereKey($id)
                    ->whereNull('rappel_envoye_le')->whereNull('annulee_le')->lockForUpdate()->first();

                if ($reservation === null) {
                    return 0;
                }

                $reservation->rappel_envoye_le = CarbonImmutable::now();
                $reservation->save();
                $this->notifications->rappel($reservation);

                return 1;
            });
        }

        return $nombre;
    }

    /** Date au format du contrat : ISO 8601 avec le décalage du fuseau de l'agence. */
    public function iso(CarbonImmutable $date): string
    {
        return $date->setTimezone($this->fuseau())->toIso8601String();
    }
}
