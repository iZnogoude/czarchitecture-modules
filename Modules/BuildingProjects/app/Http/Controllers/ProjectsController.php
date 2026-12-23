<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\LotRequest;
use Modules\BuildingProjects\Http\Requests\ProjectRequest;
use Modules\BuildingProjects\Models\Lot;
use Modules\BuildingProjects\Models\Project;
use Modules\BuildingProjects\Services\ProjectsService;

final class ProjectsController extends Controller
{
    public function __construct(private readonly ProjectsService $projects) {}

    /** Customers a project can be created for. */
    public function customers(Request $request): JsonResponse
    {
        $names = $this->projects->customers((int) $request->header('company'));

        return response()->json(['customers' => array_map(
            fn (int $id, string $name): array => ['id' => $id, 'name' => $name], array_keys($names), $names,
        )]);
    }

    public function index(Request $request): JsonResponse
    {
        $company = (int) $request->header('company');
        $customer = $request->has('customer_id') ? $request->integer('customer_id') : null;
        $names = $this->projects->customers($company);

        return response()->json(['projects' => $this->projects->all($company, $request->boolean('archived'), $customer)
            ->map(fn (Project $p): array => [
                ...$this->summary($p, $names),
                'contractors' => $p->lots->pluck('contractor')->unique('id')->pluck('name')->values(),
                'expired_insurances' => $p->lots->pluck('contractor')->unique('id')->filter(fn ($c) => $c->insuranceStatus() === 'expired')->count(),
            ])]);
    }

    public function show(Request $request, int $id): JsonResponse
    {
        return $this->detail((int) $request->header('company'), $id);
    }

    public function store(ProjectRequest $request): JsonResponse
    {
        return $this->detail($request->company(), $this->projects->save($request->company(), null, $request->validated())->id, 201);
    }

    public function update(ProjectRequest $request, int $id): JsonResponse
    {
        $this->projects->save($request->company(), $id, $request->validated());

        return $this->detail($request->company(), $id);
    }

    public function archive(Request $request, int $id): JsonResponse
    {
        $this->projects->setArchived((int) $request->header('company'), $id, true);

        return response()->json(null, 204);
    }

    public function restore(Request $request, int $id): JsonResponse
    {
        $this->projects->setArchived((int) $request->header('company'), $id, false);

        return response()->json(null, 204);
    }

    public function addLot(LotRequest $request, int $id): JsonResponse
    {
        $this->projects->addLot($request->company(), $id, $request->integer('contractor_id'), (string) $request->validated('label'));

        return $this->detail($request->company(), $id, 201);
    }

    public function removeLot(Request $request, int $id, int $lot): JsonResponse
    {
        $this->projects->removeLot((int) $request->header('company'), $id, $lot);

        return $this->detail((int) $request->header('company'), $id);
    }

    /**
     * @param  array<int, string>  $names
     * @return array<string, mixed>
     */
    private function summary(Project $p, array $names): array
    {
        return [
            'id' => $p->id,
            'name' => $p->name,
            'address' => $p->address,
            'phase' => $p->phase,
            'starts_on' => $p->starts_on?->toDateString(),
            'archived' => $p->archived_at !== null,
            'customer' => [
                'id' => $p->customer_id,
                'name' => $names[$p->customer_id] ?? $p->customer_name,
                'exists' => isset($names[$p->customer_id]),
            ],
        ];
    }

    private function detail(int $company, int $id, int $status = 200): JsonResponse
    {
        $project = $this->projects->find($company, $id);

        return response()->json(['project' => [
            ...$this->summary($project, $this->projects->customers($company)),
            'lots' => $project->lots->map(fn (Lot $l): array => [
                'id' => $l->id,
                'label' => $l->label,
                'contractor' => [
                    'id' => $l->contractor->id,
                    'name' => $l->contractor->name,
                    'trade' => $l->contractor->trade->label,
                    'contact' => $l->contractor->contacts->first()?->only(['name', 'email', 'phone']),
                    'insurance_status' => $l->contractor->insuranceStatus(),
                ],
            ])->values(),
        ]], $status);
    }
}
