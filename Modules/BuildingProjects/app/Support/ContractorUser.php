<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Support;

/** Who is signed in to the contractors' portal. Built from the session only. */
final readonly class ContractorUser
{
    public function __construct(
        public int $company,
        public string $companyName,
        public int $contractor,
        public string $contractorName,
        public int $account,
        public string $contact,
    ) {}

    /** As kept in the documents: the person, and the company they act for. */
    public function signature(): string
    {
        return mb_substr("{$this->contact} ({$this->contractorName})", 0, 255);
    }
}
