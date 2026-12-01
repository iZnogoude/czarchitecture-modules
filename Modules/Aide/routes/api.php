<?php

use Illuminate\Support\Facades\Route;
use Modules\Aide\Http\Controllers\AideController;

/*
 * Réglages lus par la page du guide : tout membre connecté de la société active.
 */
Route::prefix('api/v1/aide')
    ->middleware(['api', 'auth:sanctum', 'company'])
    ->group(function (): void {
        Route::get('reglages', [AideController::class, 'reglages'])->name('aide.reglages');
    });
