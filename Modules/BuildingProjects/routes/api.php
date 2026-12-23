<?php

use Illuminate\Support\Facades\Route;
use Modules\BuildingProjects\Http\Controllers\ContractorsController;
use Modules\BuildingProjects\Http\Controllers\DocumentsController;
use Modules\BuildingProjects\Http\Controllers\DocumentTypesController;
use Modules\BuildingProjects\Http\Controllers\OptionsController;
use Modules\BuildingProjects\Http\Controllers\ProjectsController;
use Modules\BuildingProjects\Http\Middleware\RequireAbility;

Route::prefix('api/v1/building-projects')
    ->name('building-projects.')
    ->middleware(['api', 'auth:sanctum', 'company', 'bouncer', RequireAbility::class.':building-projects:manage-projects'])
    ->where(['id' => '[0-9]{1,18}', 'contact' => '[0-9]{1,18}', 'lot' => '[0-9]{1,18}', 'step' => '[0-9]{1,18}', 'version' => '[0-9]{1,5}'])
    ->group(function (): void {
        Route::get('options', [OptionsController::class, 'index']);
        Route::post('options', [OptionsController::class, 'store']);
        Route::put('options/{id}', [OptionsController::class, 'update']);
        Route::delete('options/{id}', [OptionsController::class, 'destroy']);

        Route::get('contractors', [ContractorsController::class, 'index']);
        Route::post('contractors', [ContractorsController::class, 'store']);
        Route::get('contractors/{id}', [ContractorsController::class, 'show']);
        Route::put('contractors/{id}', [ContractorsController::class, 'update']);
        Route::post('contractors/{id}/contacts/{contact}/access', [ContractorsController::class, 'invite']);
        Route::delete('contractors/{id}/contacts/{contact}/access', [ContractorsController::class, 'cut']);
        Route::post('contractors/{id}/archive', [ContractorsController::class, 'archive']);
        Route::post('contractors/{id}/restore', [ContractorsController::class, 'restore']);

        Route::get('customers', [ProjectsController::class, 'customers']);
        Route::get('projects', [ProjectsController::class, 'index']);
        Route::post('projects', [ProjectsController::class, 'store']);
        Route::get('projects/{id}', [ProjectsController::class, 'show']);
        Route::put('projects/{id}', [ProjectsController::class, 'update']);
        Route::post('projects/{id}/archive', [ProjectsController::class, 'archive']);
        Route::post('projects/{id}/restore', [ProjectsController::class, 'restore']);
        Route::post('projects/{id}/lots', [ProjectsController::class, 'addLot']);
        Route::delete('projects/{id}/lots/{lot}', [ProjectsController::class, 'removeLot']);

        Route::get('document-types', [DocumentTypesController::class, 'index']);
        Route::post('document-types', [DocumentTypesController::class, 'store']);
        Route::put('document-types/{id}', [DocumentTypesController::class, 'update']);
        Route::delete('document-types/{id}', [DocumentTypesController::class, 'destroy']);

        Route::get('documents', [DocumentsController::class, 'index']);
        Route::post('documents', [DocumentsController::class, 'store']);
        Route::get('documents/{id}', [DocumentsController::class, 'show']);
        Route::post('documents/{id}/versions', [DocumentsController::class, 'addVersion']);
        Route::get('documents/{id}/versions/{version}/file', [DocumentsController::class, 'file']);
        Route::post('documents/{id}/restart', [DocumentsController::class, 'restart']);
        Route::post('documents/{id}/drop', [DocumentsController::class, 'drop']);
        Route::post('documents/{id}/notify', [DocumentsController::class, 'notify']);
        Route::post('documents/{id}/portal', [DocumentsController::class, 'openPortal']);
        Route::post('documents/{id}/steps', [DocumentsController::class, 'addStep']);
        Route::put('documents/{id}/steps/{step}', [DocumentsController::class, 'updateStep']);
        Route::delete('documents/{id}/steps/{step}', [DocumentsController::class, 'removeStep']);
        Route::post('documents/{id}/steps/{step}/accept', [DocumentsController::class, 'accept']);
        Route::post('documents/{id}/steps/{step}/refuse', [DocumentsController::class, 'refuse']);
        Route::get('documents/{id}/steps/{step}/proof', [DocumentsController::class, 'proof']);
    });
