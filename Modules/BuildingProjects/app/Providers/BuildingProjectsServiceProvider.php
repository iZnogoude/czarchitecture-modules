<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Lavary\Menu\Facade as Menu;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Services\Accounts;

class BuildingProjectsServiceProvider extends ModuleServiceProvider
{
    public const SLUG = 'building-projects';

    protected string $name = 'BuildingProjects';

    protected string $nameLower = 'buildingprojects';

    public function register(): void
    {
        parent::register();

        // Accounts of the contractors' contacts, apart from the host's members and customers.
        config([
            'auth.guards.'.Accounts::GUARD => ['driver' => 'session', 'provider' => Accounts::GUARD],
            'auth.providers.'.Accounts::GUARD => ['driver' => 'eloquent', 'model' => Account::class],
        ]);
    }

    public function boot(): void
    {
        parent::boot();

        $path = module_path($this->name);

        Registry::registerAbility(self::SLUG, [
            'ability' => 'manage-projects',
            'name' => 'Manage building projects and contractors',
            'depends_on' => ['view-customer'],
        ]);

        foreach (['projects' => ['BuildingOffice2Icon', 27], 'documents' => ['DocumentDuplicateIcon', 28], 'contractors' => ['WrenchScrewdriverIcon', 29]] as $page => [$icon, $priority]) {
            Registry::registerMenu(self::SLUG.'-'.$page, [
                'title' => 'buildingprojects::menu.'.$page,
                'link' => '/admin/modules/'.self::SLUG.'/'.$page,
                'icon' => $icon,
                'group' => 'main',
                'priority' => $priority,
            ]);
        }

        Registry::registerScript(self::SLUG, $path.'/dist/init.js');
        Registry::registerStyle(self::SLUG, $path.'/dist/style.css');

        $this->loadRoutesFrom($path.'/routes/api.php');
        $this->loadRoutesFrom($path.'/routes/portal.php');
        $this->loadRoutesFrom($path.'/routes/contractors.php');

        // The host has no registration for the portal's menu: its entry is added to the menu itself.
        $this->app->booted(function (): void {
            $menu = Menu::get('customer_portal_menu');
            $menu?->add('building_projects.documents', '/customer/documents');
            // Settings stay last.
            $menu?->sortBy(fn (array $items): array => [...array_slice($items, 0, -2), ...array_reverse(array_slice($items, -2))]);
        });
    }
}
