<?php

namespace Modules\BuildingProjects\Http\Controllers;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\DocumentTypeRequest;
use Modules\BuildingProjects\Models\DocumentType;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Services\DocumentTypesService;

final class DocumentTypesController extends Controller
{
    public function __construct(private readonly DocumentTypesService $types) {}

    public function index(Request $request): JsonResponse
    {
        return response()->json(['types' => $this->types->all((int) $request->header('company'))->map($this->present(...))]);
    }

    public function store(DocumentTypeRequest $request): JsonResponse
    {
        return response()->json(['type' => $this->present($this->types->save($request->company(), null, $request->validated()))], 201);
    }

    public function update(DocumentTypeRequest $request, int $id): JsonResponse
    {
        return response()->json(['type' => $this->present($this->types->save($request->company(), $id, $request->validated()))]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $type = $this->types->find((int) $request->header('company'), $id);
        if ($this->types->inUse($type)) {
            return response()->json(['message' => 'type_in_use'], 409);
        }

        try {
            $type->delete();
        } catch (QueryException) { // Used in the meantime: the foreign key refuses.
            return response()->json(['message' => 'type_in_use'], 409);
        }

        return response()->json(null, 204);
    }

    /** @return array<string, mixed> */
    private function present(DocumentType $type): array
    {
        return [
            'id' => $type->id,
            'label' => $type->label,
            'from_contractor' => $type->from_contractor,
            'needs_contractor' => $type->needsContractor(),
            'steps' => $type->steps->map(fn (TypeStep $s): array => [
                ...$s->only(TypeStep::FIELDS), 'actor_label' => $s->actorType?->label,
            ])->values(),
        ];
    }
}
