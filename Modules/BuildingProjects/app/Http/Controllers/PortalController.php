<?php

namespace Modules\BuildingProjects\Http\Controllers;

use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\PortalAnswerRequest;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentVersion;
use Modules\BuildingProjects\Services\CustomerDocuments;
use Modules\BuildingProjects\Services\Customers;
use Modules\BuildingProjects\Services\DocumentsService;
use Modules\BuildingProjects\Services\FileStore;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** The customer portal. Who is asking comes from the session, never from the address. */
final class PortalController extends Controller
{
    public function __construct(
        private readonly CustomerDocuments $documents,
        private readonly DocumentsService $circuits,
        private readonly Customers $customers,
        private readonly FileStore $files,
    ) {}

    public function index(string $company): JsonResponse
    {
        [$id, $customer, , $name] = $this->customer($company);

        return response()->json([
            'company' => $name,
            'documents' => $this->documents->all($id, $customer)->map(fn (Document $d): array => $this->summary($d, $customer))->values(),
        ]);
    }

    public function show(string $company, int $id): JsonResponse
    {
        [$companyId, $customer, , $name] = $this->customer($company);

        return $this->detail($companyId, $customer, $name, $id);
    }

    public function accept(PortalAnswerRequest $request, string $company, int $id): JsonResponse
    {
        return $this->answer($request, $company, $id, false);
    }

    public function refuse(PortalAnswerRequest $request, string $company, int $id): JsonResponse
    {
        return $this->answer($request, $company, $id, true);
    }

    public function file(string $company, int $id, int $version): StreamedResponse
    {
        [$companyId, $customer] = $this->customer($company);
        foreach ($this->documents->versions($this->documents->find($companyId, $customer, $id), $customer) as $v) {
            if ($v->number === $version) {
                return $this->files->response($v->path, $v->file_name);
            }
        }
        abort(404);
    }

    private function answer(PortalAnswerRequest $request, string $company, int $id, bool $refusing): JsonResponse
    {
        [$companyId, $customer, $user, $name] = $this->customer($company);
        $this->documents->find($companyId, $customer, $id);
        try {
            $this->circuits->answerAsCustomer($companyId, $customer, $user, $id, (int) $request->validated('step'), (int) $request->validated('version'), $refusing, $request->validated('comment'));
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 409);
        }

        return $this->detail($companyId, $customer, $name, $id);
    }

    /**
     * The signed-in customer, on the portal of their own company only.
     *
     * @return array{int, int, string, string} company, customer, their name, company name
     */
    private function customer(string $slug): array
    {
        $user = auth('customer')->user();
        $id = (int) $user?->getAttribute('company_id');
        $company = $this->customers->company($id);
        abort_unless($company['slug'] !== '' && $company['slug'] === $slug, 404);

        return [$id, (int) $user?->getAuthIdentifier(), (string) $user?->getAttribute('name'), $company['name']];
    }

    /** @return array<string, mixed> */
    private function summary(Document $d, int $customer): array
    {
        $pending = $this->documents->pending($d);
        $answer = $this->documents->answers($d, $customer)[0] ?? null;
        $version = $this->documents->versions($d, $customer)[0] ?? null;

        return [
            'id' => $d->id,
            'name' => $d->name,
            'type' => $d->type->label,
            'project' => $d->project->name,
            'contractor' => $d->contractor?->name,
            'amount' => $version?->amount,
            'currency' => $d->currency,
            'pending' => $pending === null ? null : [
                'step' => $pending->id, 'action' => $pending->action, 'version' => $version?->number,
                'since' => $pending->started_on?->toDateString(), 'due_on' => $pending->dueOn()?->toDateString(),
            ],
            'answer' => $answer === null ? null : $this->answerFacts($answer),
        ];
    }

    /** @return array<string, mixed> */
    private function answerFacts(DocumentStep $s): array
    {
        $own = $s->channel === 'portal';

        return [
            'id' => $s->id, 'action' => $s->action, 'state' => $s->state, 'version' => $s->version, 'at' => $s->decided_at?->toIso8601String(),
            // Recorded by the office: the remark is theirs, not the customer's.
            'own' => $own, 'comment' => $own ? $s->comment : null,
        ];
    }

    private function detail(int $company, int $customer, string $name, int $id): JsonResponse
    {
        $d = $this->documents->find($company, $customer, $id);

        return response()->json(['company' => $name, 'document' => [
            ...$this->summary($d, $customer),
            'answers' => array_map($this->answerFacts(...), $this->documents->answers($d, $customer)),
            'versions' => array_map(fn (DocumentVersion $v): array => [...$v->only(['number', 'amount', 'file_name']), 'shown' => FileStore::shown($v->path)], $this->documents->versions($d, $customer)),
        ]]);
    }
}
