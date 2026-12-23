<?php

namespace Modules\BuildingProjects\Jobs;

use Illuminate\Foundation\Bus\Dispatchable;
use Modules\BuildingProjects\Services\Accounts;
use Throwable;

/** Run after the reply, whose time then does not tell whether the address is known. */
final class SendPasswordLink
{
    use Dispatchable;

    public function __construct(private readonly int $company, private readonly string $email) {}

    public function handle(Accounts $accounts): void
    {
        try {
            $accounts->forgot($this->company, $this->email);
        } catch (Throwable $e) {
            report($e);
        }
    }
}
