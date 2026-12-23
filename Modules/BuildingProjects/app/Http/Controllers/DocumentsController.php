<?php

namespace Modules\BuildingProjects\Http\Controllers;

use Closure;
use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Routing\Controller;
use Modules\BuildingProjects\Http\Requests\AnswerRequest;
use Modules\BuildingProjects\Http\Requests\AskRequest;
use Modules\BuildingProjects\Http\Requests\DocumentRequest;
use Modules\BuildingProjects\Http\Requests\StepRequest;
use Modules\BuildingProjects\Http\Requests\VersionRequest;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentEvent;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentVersion;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Services\ContractorDocuments;
use Modules\BuildingProjects\Services\Customers;
use Modules\BuildingProjects\Services\DocumentsService;
use Modules\BuildingProjects\Services\FileStore;
use Modules\BuildingProjects\Services\Notices;
use Symfony\Component\HttpFoundation\StreamedResponse;

final class DocumentsController extends Controller
{
    public function __construct(private readonly DocumentsService $documents, private readonly FileStore $files, private readonly Customers $customers, private readonly Notices $notices, private readonly ContractorDocuments $forContractor) {}

    /** One view of the company's documents, or every document of `project_id`. */
    public function index(Request $request): JsonResponse
    {
        $company = $this->company($request);
        if ($request->has('project_id')) {
            return response()->json(['documents' => $this->documents->ofProject($company, $request->integer('project_id'))->map($this->summary(...))]);
        }

        $view = in_array($request->query('view'), DocumentsService::VIEWS, true) ? $request->query('view') : 'mine';
        $page = $this->documents->view($company, $view);

        return response()->json([
            'counts' => $this->documents->counts($company),
            'documents' => array_map($this->summary(...), $page->items()),
            'more' => $page->hasMorePages(),
        ]);
    }

    public function show(Request $request, int $id): JsonResponse
    {
        return $this->detail($this->company($request), $id);
    }

    public function store(DocumentRequest $request): JsonResponse
    {
        $data = [...$request->safe()->except('file'), 'amount' => $request->amount()];

        return $this->detail($request->company(), $this->documents->create($request->company(), $this->user($request), $data, $this->upload($request)), 201);
    }

    public function addVersion(VersionRequest $request, int $id): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents
            ->newVersion($company, $id, $user, (int) $request->validated('after'), $request->amount(), $this->upload($request)));
    }

    public function accept(AnswerRequest $request, int $id, int $step): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents
            ->accept($company, $id, $step, $user, $request->safe()->only(['channel', 'comment']), $request->file('file')));
    }

    public function refuse(AnswerRequest $request, int $id, int $step): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents
            ->refuse($company, $id, $step, $user, $request->safe()->only(['channel', 'comment'])));
    }

    public function restart(AskRequest $request, int $id): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents->restart($company, $id, $user, $request->validated('message')));
    }

    public function drop(AskRequest $request, int $id): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents->drop($company, $id, $user, $request->boolean('tell'), $request->validated('message')));
    }

    /** Sends the customer or the contractor the email again. */
    public function notify(Request $request, int $id): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->notices->tellAgain($company, $id, $user));
    }

    /** Opens the portal to the customer of the document, then tells them. */
    public function openPortal(Request $request, int $id): JsonResponse
    {
        return $this->change($request, $id, function (int $company, string $user) use ($request, $id): void {
            $this->customers->openPortal($company, $this->documents->find($company, $id)->project->customer_id, $request->user());
            $this->notices->tellTurn($id, $user);
        });
    }

    public function addStep(StepRequest $request, int $id): JsonResponse
    {
        $before = $request->validated('before');

        return $this->change($request, $id, fn (int $company, string $user) => $this->documents
            ->addStep($company, $id, $user, $request->step(), $before === null ? null : (int) $before, $request->validated('reason')));
    }

    public function updateStep(StepRequest $request, int $id, int $step): JsonResponse
    {
        return $this->change($request, $id, fn (int $company, string $user) => $this->documents
            ->changeStep($company, $id, $step, $user, $request->step(), $request->validated('reason')));
    }

    public function removeStep(Request $request, int $id, int $step): JsonResponse
    {
        $reason = $request->input('reason');
        if (! is_string($reason) || trim($reason) === '' || mb_strlen($reason) > 1000) {
            return response()->json(['errors' => ['reason' => ['required']]], 422);
        }

        return $this->change($request, $id, fn (int $company, string $user) => $this->documents->removeStep($company, $id, $step, $user, $reason));
    }

    public function file(Request $request, int $id, int $version): StreamedResponse
    {
        $found = $this->documents->find($this->company($request), $id)->versions->firstWhere('number', $version) ?? abort(404);

        return $this->files->response($found->path, $found->file_name);
    }

    public function proof(Request $request, int $id, int $step): StreamedResponse
    {
        $found = $this->documents->find($this->company($request), $id)->steps->firstWhere('id', $step);
        abort_if($found?->proof_path === null, 404);

        return $this->files->response($found->proof_path, (string) $found->proof_name);
    }

    /** @param  Closure(int, string): void  $change */
    private function change(Request $request, int $id, Closure $change): JsonResponse
    {
        try {
            $change($this->company($request), $this->user($request));
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 409);
        }

        return $this->detail($this->company($request), $id);
    }

    private function company(Request $request): int
    {
        return (int) $request->header('company');
    }

    private function user(Request $request): string
    {
        return (string) $request->user()?->getAttribute('name');
    }

    private function upload(Request $request): UploadedFile
    {
        $file = $request->file('file');
        abort_unless($file instanceof UploadedFile, 422);

        return $file;
    }

    /** @return array<string, mixed> */
    private function summary(Document $d): array
    {
        $step = $d->currentStep;

        return [
            'id' => $d->id,
            'name' => $d->name,
            'state' => $d->state,
            'type' => $d->type->label,
            'project' => ['id' => $d->project->id, 'name' => $d->project->name, 'customer_id' => $d->project->customer_id, 'customer' => $d->project->customer_name, 'archived' => $d->project->archived_at !== null],
            'contractor' => $d->contractor?->only(['id', 'name']),
            'version' => $d->latestVersion?->number,
            'amount' => $d->latestVersion?->amount,
            'currency' => $d->currency,
            'step' => $step === null ? null : [
                'label' => $step->label, 'actor' => $step->actor, 'actor_label' => $step->actorType?->label,
                'due_on' => $step->dueOn()?->toDateString(), 'late' => $step->dueOn()?->lt(today()) ?? false,
                'untold' => $step->isForCustomer() && $step->notified_at === null,
            ],
        ];
    }

    private function detail(int $company, int $id, int $status = 200): JsonResponse
    {
        $document = $this->documents->find($company, $id);
        $step = $document->currentStep;
        $told = $document->contractor_id === null || $document->project->archived_at !== null ? null : $this->notices->contractorStep($document);

        return response()->json(['document' => [
            ...$this->summary($document),
            'customer_turn' => ! $step?->isForCustomer() ? null : [
                ...$this->customers->portal($company, $document->project->customer_id),
                'notified_at' => $step->notified_at?->toIso8601String(), 'failed' => $step->notice_failed,
            ],
            // The step the contractor is told about, and whether they can be.
            'contractor_turn' => $told === null ? null : [
                'step' => $told->id, 'access' => $this->notices->contractorAccess($document),
                'notified_at' => $told->notified_at?->toIso8601String(), 'failed' => $told->notice_failed,
            ],
            'contractor_access' => $document->contractor_id === null ? null : $this->notices->contractorAccess($document),
            'contractor_sees' => $this->forContractor->sees($document),
            'versions' => $document->versions->map(fn (DocumentVersion $v): array => [
                ...$v->only(['number', 'amount', 'file_name', 'size', 'sha256', 'user_name']),
                'shown' => FileStore::shown($v->path),
                'at' => $v->created_at->toIso8601String(),
            ])->values(),
            'steps' => $document->steps->map(fn (DocumentStep $s): array => [
                ...$s->only(['id', 'round', ...TypeStep::FIELDS, 'state', 'decided_by', 'version', 'channel', 'comment', 'proof_name', 'request']),
                'actor_label' => $s->actorType?->label,
                'due_on' => $s->dueOn()?->toDateString(),
                'at' => $s->decided_at?->toIso8601String(),
            ])->values(),
            'events' => $document->events->map(fn (DocumentEvent $e): array => [
                ...$e->only(['id', 'kind', 'data', 'user_name']), 'at' => $e->created_at->toIso8601String(),
            ])->values(),
        ]], $status);
    }
}
