<?php

use Illuminate\Support\Facades\Route;
use Modules\BuildingProjects\Http\Controllers\ContractorAccessController;
use Modules\BuildingProjects\Http\Controllers\ContractorPageController;
use Modules\BuildingProjects\Http\Controllers\ContractorPortalController;
use Modules\BuildingProjects\Http\Middleware\RequireContractor;

/*
 * The contractors' portal, under the only addresses the host serves on its portal's own
 * domain. In the 'web' group: these accounts exist in a session only, never as API tokens.
 */
Route::prefix('api/v1/{company}/customer/building-projects/contractor')
    ->name('building-projects.contractor.')
    ->middleware(['web', 'throttle:240,1'])
    ->where(['id' => '[0-9]{1,18}', 'version' => '[0-9]{1,5}'])
    ->group(function (): void {
        Route::post('sign-in', [ContractorAccessController::class, 'signIn']);
        Route::post('sign-out', [ContractorAccessController::class, 'signOut']);
        Route::post('forgot', [ContractorAccessController::class, 'forgot']);
        Route::post('link', [ContractorAccessController::class, 'link']);
        Route::post('password', [ContractorAccessController::class, 'password']);

        Route::middleware(RequireContractor::class)->group(function (): void {
            Route::get('home', [ContractorPortalController::class, 'home']);
            Route::post('documents', [ContractorPortalController::class, 'store']);
            Route::get('documents/{id}', [ContractorPortalController::class, 'show']);
            Route::get('documents/{id}/versions/{version}/file', [ContractorPortalController::class, 'file']);
            Route::post('documents/{id}/versions', [ContractorPortalController::class, 'addVersion']);
            Route::post('documents/{id}/accept', [ContractorPortalController::class, 'accept']);
            Route::post('documents/{id}/refuse', [ContractorPortalController::class, 'refuse']);
        });
    });

Route::prefix('{company}/customer/contractors')->name('building-projects.contractors.')->group(function (): void {
    Route::get('assets/{file}', [ContractorPageController::class, 'asset']);
    Route::get('{page?}', [ContractorPageController::class, 'page'])->where('page', '[\w/-]*')->middleware('web')->name('page');
});
