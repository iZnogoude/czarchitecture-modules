<?php

namespace Modules\BuildingProjects\Jobs;

use Illuminate\Foundation\Bus\Dispatchable;
use Modules\BuildingProjects\Services\Notices;

/** Tells whoever comes next, once the person who acted from a portal has their reply. */
final class TellTurn
{
    use Dispatchable;

    public function __construct(private readonly int $document, private readonly string $user) {}

    public function handle(Notices $notices): void
    {
        $notices->tellTurn($this->document, $this->user);
    }
}
