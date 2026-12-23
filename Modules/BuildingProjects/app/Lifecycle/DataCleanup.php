<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Lifecycle;

use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;
use Modules\BuildingProjects\Services\FileStore;

/**
 * The files of the documents; the tables are dropped by the migrations.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void
    {
        (new FileStore)->deleteAll();
    }
}
