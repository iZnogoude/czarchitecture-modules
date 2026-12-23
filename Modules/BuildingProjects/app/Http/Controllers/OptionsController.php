<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Controllers;

use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\OptionRequest;
use Modules\BuildingProjects\Models\Option;
use Modules\BuildingProjects\Services\OptionsService;

final class OptionsController extends Controller
{
    public function __construct(private readonly OptionsService $options) {}

    public function index(Request $request): JsonResponse
    {
        $options = $this->options->all((int) $request->header('company'))->groupBy('kind')
            ->map(fn ($list) => $list->map($this->present(...))->values());

        return response()->json([
            'types' => $options['type'] ?? [],
            'trades' => $options['trade'] ?? [],
            'registration' => config('buildingprojects.registration'),
        ]);
    }

    public function store(OptionRequest $request): JsonResponse
    {
        $option = Option::query()->create(['company_id' => $request->company(), ...$request->validated()]);

        return response()->json(['option' => $this->present($option)], 201);
    }

    public function update(OptionRequest $request, int $id): JsonResponse
    {
        $option = $this->options->find($request->company(), $id);
        $option->update(['label' => $request->validated('label')]);

        return response()->json(['option' => $this->present($option)]);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $option = $this->options->find((int) $request->header('company'), $id);

        if ($this->options->inUse($option)) {
            return response()->json(['message' => 'option_in_use'], 409);
        }

        try {
            $option->delete();
        } catch (QueryException) { // Used in the meantime: the foreign key refuses.
            return response()->json(['message' => 'option_in_use'], 409);
        }

        return response()->json(null, 204);
    }

    /** @return array{id: int, label: string} */
    private function present(Option $option): array
    {
        return ['id' => $option->id, 'label' => $option->label];
    }
}
