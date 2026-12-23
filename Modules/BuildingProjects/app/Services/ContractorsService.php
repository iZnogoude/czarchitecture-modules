<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Services;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Modules\BuildingProjects\Models\Contractor;

final class ContractorsService
{
    /** @return Collection<int, Contractor> */
    public function all(int $company, bool $archived): Collection
    {
        return Contractor::query()->where('company_id', $company)
            ->whereNull('archived_at', not: $archived)
            ->with(['type', 'trade', 'contacts'])
            ->withCount(['lots as projects_count' => fn ($q) => $q->select(DB::raw('count(distinct project_id)'))])
            ->orderBy('name')->orderBy('id')->get();
    }

    public function find(int $company, int $id): Contractor
    {
        return Contractor::query()->where('company_id', $company)
            ->with(['type', 'trade', 'contacts.account', 'lots.project'])->findOrFail($id);
    }

    /** @param  array<string, mixed>  $data */
    public function save(int $company, ?int $id, array $data): Contractor
    {
        $contacts = array_values($data['contacts'] ?? []);
        unset($data['contacts']);

        return DB::transaction(function () use ($company, $id, $data, $contacts): Contractor {
            $contractor = $id === null
                ? new Contractor(['company_id' => $company])
                : Contractor::query()->where('company_id', $company)->lockForUpdate()->findOrFail($id);
            $contractor->fill($data)->save();
            $this->syncContacts($contractor, $contacts);

            return $this->find($company, $contractor->id);
        });
    }

    /**
     * Ids are kept, since other features may refer to a contact. An id that is not one
     * of this contractor's contacts counts as a new contact.
     *
     * @param  list<array<string, mixed>>  $contacts
     */
    private function syncContacts(Contractor $contractor, array $contacts): void
    {
        $existing = $contractor->contacts()->with('account')->get()->keyBy('id');
        $kept = [];

        foreach ($contacts as $position => $data) {
            $contact = $existing->pull((int) ($data['id'] ?? 0)) ?? $contractor->contacts()->make();
            unset($data['id']);
            $contact->fill([...$data, 'position' => $position])->save();
            // An access belongs to the address it was sent to: a new address needs a new invitation.
            if ($contact->account !== null && $contact->account->email !== Accounts::normal((string) $contact->email)) {
                $contact->account->delete();
            }
            $kept[] = $contact->id;
        }

        $contractor->contacts()->whereNotIn('id', $kept)->delete();
    }

    /** False when the contractor still works on an open project. */
    public function archive(int $company, int $id): bool
    {
        return DB::transaction(function () use ($company, $id): bool {
            $contractor = Contractor::query()->where('company_id', $company)->lockForUpdate()->findOrFail($id);

            if ($contractor->lots()->whereHas('project', fn ($q) => $q->whereNull('archived_at')->where('phase', '!=', 'closed'))->exists()) {
                return false;
            }

            $contractor->forceFill(['archived_at' => $contractor->archived_at ?? now()])->save();

            return true;
        });
    }

    public function restore(int $company, int $id): void
    {
        Contractor::query()->where('company_id', $company)->findOrFail($id)->forceFill(['archived_at' => null])->save();
    }
}
