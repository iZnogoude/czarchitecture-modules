<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Services;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use InvoiceShelf\Modules\Contracts\Host\CompanyDataReader;
use Modules\BuildingProjects\Models\Contractor;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\Lot;
use Modules\BuildingProjects\Models\Project;

final class ProjectsService
{
    /** The host's reader has no paging: beyond this, the customer list is cut. */
    private const MAX_CUSTOMERS = 1000;

    public function __construct(private readonly CompanyDataReader $host) {}

    /** @return Collection<int, Project> */
    public function all(int $company, bool $archived, ?int $customer): Collection
    {
        return Project::query()->where('company_id', $company)
            ->whereNull('archived_at', not: $archived)
            ->when($customer !== null, fn ($q) => $q->where('customer_id', $customer))
            ->with('lots.contractor')->orderByDesc('id')->get();
    }

    public function find(int $company, int $id): Project
    {
        return Project::query()->where('company_id', $company)
            ->with(['lots.contractor.trade', 'lots.contractor.contacts'])->findOrFail($id);
    }

    /** @return array<int, string> name by customer id */
    public function customers(int $company): array
    {
        $names = [];
        foreach ($this->host->searchCustomers($company, null, self::MAX_CUSTOMERS) as $customer) {
            $names[(int) $customer['id']] = (string) $customer['name'];
        }

        return $names;
    }

    /** @param  array<string, mixed>  $data */
    public function save(int $company, ?int $id, array $data): Project
    {
        $project = $id === null
            ? new Project(['company_id' => $company])
            : Project::query()->where('company_id', $company)->findOrFail($id);
        $customer = $this->host->findCustomer($company, (int) $data['customer_id']);

        if ($customer !== null) {
            $data['customer_name'] = (string) $customer['name'];
        } elseif (! $project->exists || $project->customer_id !== (int) $data['customer_id']) {
            // Unknown, or another company's. A deleted customer stays on its own project.
            throw ValidationException::withMessages(['customer_id' => 'invalid']);
        }

        $project->fill($data);
        if ($project->exists && $project->isDirty('customer_id')) {
            // The new customer was told nothing about the documents waiting for them.
            DocumentStep::query()->where('state', 'current')->whereIn('document_id', Document::query()->where('project_id', $project->id)->select('id'))
                ->update(['notified_at' => null, 'notice_failed' => false]);
        }
        $project->save();

        return $this->find($company, $project->id);
    }

    public function setArchived(int $company, int $id, bool $archived): void
    {
        Project::query()->where('company_id', $company)->findOrFail($id)
            ->forceFill(['archived_at' => $archived ? now() : null])->save();
    }

    public function addLot(int $company, int $id, int $contractorId, string $label): void
    {
        DB::transaction(function () use ($company, $id, $contractorId, $label): void {
            $project = Project::query()->where('company_id', $company)->findOrFail($id);
            // Locked against an archiving at the same moment.
            $contractor = Contractor::query()->where('company_id', $company)->whereNull('archived_at')->lockForUpdate()->find($contractorId);

            if ($contractor === null) {
                throw ValidationException::withMessages(['contractor_id' => 'invalid']);
            }

            $project->lots()->create(['contractor_id' => $contractor->id, 'label' => $label]);
        });
    }

    public function removeLot(int $company, int $id, int $lot): void
    {
        $project = Project::query()->where('company_id', $company)->findOrFail($id);
        Lot::query()->where('project_id', $project->id)->findOrFail($lot)->delete();
    }
}
