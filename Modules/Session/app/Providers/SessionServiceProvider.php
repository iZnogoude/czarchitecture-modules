<?php

declare(strict_types=1);

namespace Modules\Session\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;

/**
 * Un script seul, chargé sur toutes les pages : ni route, ni table, ni menu.
 */
class SessionServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Session';

    protected string $nameLower = 'session';

    public function boot(): void
    {
        parent::boot();

        Registry::registerScript('session', module_path($this->name).'/dist/init.js');
    }
}
