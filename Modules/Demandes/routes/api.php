<?php

use Illuminate\Support\Facades\Route;
use Modules\Demandes\Http\Controllers\DemandesController;
use Modules\Demandes\Http\Controllers\SitePublicController;
use Modules\Demandes\Http\Middleware\ChampPiege;
use Modules\Demandes\Http\Middleware\ExigePermission;
use Modules\Demandes\Http\Middleware\LimiteSitePublic;

/*
 * Route publique du contrat (site czarchitecture.fr) : sans connexion, limitée par
 * adresse IP. Le CORS vient de la configuration du cœur (`api/*`).
 */
Route::post('api/public/demandes', [SitePublicController::class, 'envoyer'])
    ->middleware(['api', LimiteSitePublic::class, ChampPiege::class])
    ->name('demandes.public.envoyer');

/*
 * Écran de l'architecte : la pile du cœur (membre connecté de la société active),
 * puis la permission du module.
 */
Route::prefix('api/v1/demandes')
    ->middleware(['api', 'auth:sanctum', 'company', 'bouncer', ExigePermission::class.':demandes:voir-demandes'])
    ->group(function (): void {
        Route::get('/', [DemandesController::class, 'index'])->name('demandes.index');
        Route::get('{id}', [DemandesController::class, 'show'])->name('demandes.show');
    });
