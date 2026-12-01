<?php

declare(strict_types=1);

namespace Modules\RendezVous\Exceptions;

use RuntimeException;

/**
 * Refus métier d'une action sur les créneaux ou les réservations, avec le statut
 * HTTP et le code d'erreur du contrat. `champ` désigne le champ fautif d'un 422.
 */
final class RefusRendezVous extends RuntimeException
{
    private function __construct(
        public readonly int $statut,
        public readonly string $codeErreur,
        string $message,
        public readonly ?string $champ = null,
    ) {
        parent::__construct($message);
    }

    public static function creneauInconnu(): self
    {
        return new self(422, 'validation_error', "Ce créneau n'existe pas.", 'creneau');
    }

    public static function creneauIndisponible(): self
    {
        return new self(409, 'conflict', "Ce créneau vient d'être réservé. Choisissez-en un autre.");
    }

    public static function typeNonPropose(): self
    {
        return new self(422, 'validation_error', "Ce type de rendez-vous n'est pas proposé sur ce créneau.", 'type');
    }

    public static function chevauchement(): self
    {
        return new self(422, 'validation_error', 'Ce créneau chevauche un créneau existant.', 'debut');
    }

    public static function creneauPasse(): self
    {
        return new self(422, 'validation_error', 'Un créneau doit commencer dans le futur.', 'debut');
    }

    public static function creneauReserve(): self
    {
        return new self(409, 'conflict', 'Ce créneau est réservé : annulez la réservation avant de le supprimer.');
    }

    public static function reservationIntrouvable(): self
    {
        return new self(404, 'not_found', 'Rendez-vous introuvable : le lien est incomplet ou invalide.');
    }

    public static function dejaAnnule(): self
    {
        return new self(409, 'conflict', 'Ce rendez-vous est déjà annulé.');
    }

    public static function tropTardPourAnnuler(): self
    {
        return new self(409, 'conflict', 'Ce rendez-vous a déjà commencé : il ne peut plus être annulé en ligne.');
    }

    /** @return array<string, string> */
    public function details(): array
    {
        return $this->champ === null ? [] : [$this->champ => $this->getMessage()];
    }
}
