<?php

use Illuminate\Support\Facades\Route;
use Modules\RendezVous\Http\Controllers\CreneauxController;
use Modules\RendezVous\Http\Controllers\SitePublicController;
use Modules\RendezVous\Http\Middleware\ChampPiege;
use Modules\RendezVous\Http\Middleware\ExigePermission;
use Modules\RendezVous\Http\Middleware\LimiteSitePublic;

/*
 * Routes publiques du contrat (site czarchitecture.fr) : sans connexion, limitées
 * par adresse IP. Le CORS vient de la configuration du cœur (`api/*`,
 * CORS_ALLOWED_ORIGINS).
 */
Route::prefix('api/public')->middleware(['api'])->group(function (): void {
    Route::get('creneaux', [SitePublicController::class, 'creneaux'])
        ->middleware(LimiteSitePublic::class.':lecture')
        ->name('rendez-vous.public.creneaux');

    Route::post('reservations', [SitePublicController::class, 'reserver'])
        ->middleware([LimiteSitePublic::class.':envoi', ChampPiege::class])
        ->name('rendez-vous.public.reservations');

    // Lien d'annulation reçu par e-mail (jeton signé dans le corps).
    Route::post('reservations/{id}/consulter', [SitePublicController::class, 'consulter'])
        ->middleware(LimiteSitePublic::class.':lecture')
        ->name('rendez-vous.public.reservations.consulter');

    Route::post('reservations/{id}/annuler', [SitePublicController::class, 'annuler'])
        ->middleware(LimiteSitePublic::class.':envoi')
        ->name('rendez-vous.public.reservations.annuler');
});

/*
 * Écran de l'architecte : la pile du cœur (membre connecté de la société active),
 * puis la permission du module.
 */
Route::prefix('api/v1/rendez-vous')
    ->middleware(['api', 'auth:sanctum', 'company', 'bouncer', ExigePermission::class.':rendez-vous:gerer-creneaux'])
    ->group(function (): void {
        Route::get('creneaux', [CreneauxController::class, 'index'])->name('rendez-vous.creneaux.index');
        Route::post('creneaux', [CreneauxController::class, 'store'])->name('rendez-vous.creneaux.store');
        Route::delete('creneaux/{id}', [CreneauxController::class, 'destroy'])->name('rendez-vous.creneaux.destroy');
        Route::post('reservations/{id}/annulation', [CreneauxController::class, 'annulerReservation'])->name('rendez-vous.reservations.annuler');
    });
