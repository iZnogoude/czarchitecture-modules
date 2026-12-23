<?php

namespace Modules\BuildingProjects\Jobs;

use Illuminate\Foundation\Bus\Dispatchable;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Services\Notices;

/** Run once the customer has their reply: they do not wait for the mail server. */
final class TellOffice
{
    use Dispatchable;

    public function __construct(private readonly int $step, private readonly string $customer) {}

    public function handle(Notices $notices): void
    {
        $step = DocumentStep::query()->with('document.project')->find($this->step);
        if ($step !== null) {
            $notices->tellOffice($step->document, $step, $this->customer);
        }
    }
}
