<?php

declare(strict_types=1);

namespace Modules\MailsTest\Lifecycle;

use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;

/**
 * Le module ne stocke rien.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void {}
}
