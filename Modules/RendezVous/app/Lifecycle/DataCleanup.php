<?php

declare(strict_types=1);

namespace Modules\RendezVous\Lifecycle;

use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;

/**
 * Le module ne crée rien hors de ses tables, que ses migrations suppriment.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void {}
}
