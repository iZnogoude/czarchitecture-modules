<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Lifecycle;

use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;

/**
 * Nothing is created outside the module's own tables, which its migrations drop.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void {}
}
