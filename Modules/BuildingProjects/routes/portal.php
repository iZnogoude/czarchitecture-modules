<?php

use Illuminate\Support\Facades\Route;
use Modules\BuildingProjects\Http\Controllers\PortalController;

// Under the addresses the host serves on the portal's own domain, behind its sign-in.
Route::prefix('api/v1/{company}/customer/building-projects')
    ->name('building-projects.portal.')
    ->middleware(['api', 'auth:customer', 'customer-portal'])
    ->where(['id' => '[0-9]{1,18}', 'version' => '[0-9]{1,5}'])
    ->group(function (): void {
        Route::get('documents', [PortalController::class, 'index']);
        Route::get('documents/{id}', [PortalController::class, 'show']);
        Route::get('documents/{id}/versions/{version}/file', [PortalController::class, 'file']);
        Route::post('documents/{id}/accept', [PortalController::class, 'accept']);
        Route::post('documents/{id}/refuse', [PortalController::class, 'refuse']);
    });
