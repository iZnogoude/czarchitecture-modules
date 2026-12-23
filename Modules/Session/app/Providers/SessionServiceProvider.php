<?php

declare(strict_types=1);

namespace Modules\Session\Providers;

use Illuminate\Routing\Router;
use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Session\Http\Middleware\ConnexionUnique;

/**
 * Un script chargé sur toutes les pages et un filtre sur la page de connexion :
 * ni route, ni table, ni menu.
 */
class SessionServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Session';

    protected string $nameLower = 'session';

    public function boot(): void
    {
        parent::boot();

        Registry::registerScript('session', module_path($this->name).'/dist/init.js');

        $this->app->make(Router::class)->pushMiddlewareToGroup('web', ConnexionUnique::class);
    }
}
