<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;

class BuildingProjectsServiceProvider extends ModuleServiceProvider
{
    public const SLUG = 'building-projects';

    protected string $name = 'BuildingProjects';

    protected string $nameLower = 'buildingprojects';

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
    }
}
