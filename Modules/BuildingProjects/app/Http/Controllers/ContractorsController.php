<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Controllers;

use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\ContractorRequest;
use Modules\BuildingProjects\Models\Contact;
use Modules\BuildingProjects\Models\Contractor;
use Modules\BuildingProjects\Models\Lot;
use Modules\BuildingProjects\Services\Accounts;
use Modules\BuildingProjects\Services\ContractorsService;
use Modules\BuildingProjects\Services\ProjectsService;

final class ContractorsController extends Controller
{
    public function __construct(
        private readonly ContractorsService $contractors,
        private readonly ProjectsService $projects,
        private readonly Accounts $accounts,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $list = $this->contractors->all((int) $request->header('company'), $request->boolean('archived'));

        return response()->json(['contractors' => $list->map(fn (Contractor $c): array => [
            ...$this->summary($c),
            'projects_count' => (int) $c->getAttribute('projects_count'),
        ])]);
    }

    public function show(Request $request, int $id): JsonResponse
    {
        return $this->detail((int) $request->header('company'), $this->contractors->find((int) $request->header('company'), $id));
    }

    public function store(ContractorRequest $request): JsonResponse
    {
        return $this->detail($request->company(), $this->contractors->save($request->company(), null, $request->validated()), 201);
    }

    public function update(ContractorRequest $request, int $id): JsonResponse
    {
        return $this->detail($request->company(), $this->contractors->save($request->company(), $id, $request->validated()));
    }

    public function archive(Request $request, int $id): JsonResponse
    {
        return $this->contractors->archive((int) $request->header('company'), $id)
            ? response()->json(null, 204)
            : response()->json(['message' => 'contractor_on_open_project'], 409);
    }

    public function restore(Request $request, int $id): JsonResponse
    {
        $this->contractors->restore((int) $request->header('company'), $id);

        return response()->json(null, 204);
    }

    /** Gives a contact access to the contractors' portal, or sends the invitation again. */
    public function invite(Request $request, int $id, int $contact): JsonResponse
    {
        $company = (int) $request->header('company');
        try {
            $this->accounts->invite($company, $id, $contact);
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 409);
        }

        return $this->detail($company, $this->contractors->find($company, $id));
    }

    public function cut(Request $request, int $id, int $contact): JsonResponse
    {
        $company = (int) $request->header('company');
        $this->accounts->cut($company, $id, $contact);

        return $this->detail($company, $this->contractors->find($company, $id));
    }

    /** @return array<string, mixed> */
    private function summary(Contractor $c): array
    {
        return [
            'id' => $c->id,
            'name' => $c->name,
            'type' => ['id' => $c->type->id, 'label' => $c->type->label],
            'trade' => ['id' => $c->trade->id, 'label' => $c->trade->label],
            'contacts' => $c->contacts->map(fn (Contact $k): array => $k->only(['id', 'name', 'role', 'email', 'phone']))->values(),
            'insurance_until' => $c->insurance_until?->toDateString(),
            'insurance_status' => $c->insuranceStatus(),
            'archived' => $c->archived_at !== null,
        ];
    }

    private function detail(int $company, Contractor $c, int $status = 200): JsonResponse
    {
        $names = $c->lots->isEmpty() ? [] : $this->projects->customers($company);

        return response()->json(['contractor' => [
            ...$this->summary($c),
            'contacts' => $c->contacts->map(fn (Contact $k): array => [
                ...$k->only(['id', 'name', 'role', 'email', 'phone']),
                'access' => $k->account === null ? null : [
                    'state' => $k->account->state(),
                    'invited_at' => $k->account->invited_at?->toIso8601String(),
                    'until' => $k->account->token_until?->toIso8601String(),
                    'last_seen_at' => $k->account->last_seen_at?->toIso8601String(),
                ],
            ])->values(),
            ...$c->only(['registration_number', 'address', 'insurer', 'insurance_policy', 'note']),
            'lots' => $c->lots->map(fn (Lot $l): array => [
                'id' => $l->id,
                'label' => $l->label,
                'project' => [
                    'id' => $l->project->id,
                    'name' => $l->project->name,
                    'phase' => $l->project->phase,
                    'archived' => $l->project->archived_at !== null,
                    'customer_name' => $names[$l->project->customer_id] ?? $l->project->customer_name,
                ],
            ])->values(),
        ]], $status);
    }
}
