<?php

declare(strict_types=1);

namespace Modules\Evenements\Lifecycle;

use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;

/**
 * Le module ne crée rien hors de sa table, que sa migration supprime.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void {}
}
