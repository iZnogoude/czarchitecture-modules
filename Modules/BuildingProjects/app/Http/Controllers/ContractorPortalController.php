<?php

namespace Modules\BuildingProjects\Http\Controllers;

use Closure;
use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\RateLimiter;
use Modules\BuildingProjects\Http\Requests\ContractorDepositRequest;
use Modules\BuildingProjects\Http\Requests\PortalAnswerRequest;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentType;
use Modules\BuildingProjects\Models\DocumentVersion;
use Modules\BuildingProjects\Models\Project;
use Modules\BuildingProjects\Services\ContractorDocuments;
use Modules\BuildingProjects\Services\DocumentsService;
use Modules\BuildingProjects\Services\DocumentTypesService;
use Modules\BuildingProjects\Services\FileStore;
use Modules\BuildingProjects\Support\ContractorUser;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** The contractors' portal, once signed in. Who is asking comes from the session, never from the request. */
final class ContractorPortalController extends Controller
{
    public function __construct(
        private readonly ContractorDocuments $documents,
        private readonly DocumentsService $circuits,
        private readonly DocumentTypesService $types,
        private readonly FileStore $files,
    ) {}

    public function home(Request $request): JsonResponse
    {
        $user = $this->user($request);

        return response()->json([
            'user' => ['name' => $user->contact, 'contractor' => $user->contractorName],
            'documents' => $this->documents->all($user->company, $user->contractor)->map($this->summary(...))->values(),
            'projects' => $this->documents->projects($user->company, $user->contractor)->map(fn (Project $p): array => [
                ...$p->only(['id', 'name', 'address']), 'lots' => $p->lots->pluck('label')->values(),
            ])->values(),
            'types' => $this->documents->types($this->types->all($user->company))->map(fn (DocumentType $t): array => $t->only(['id', 'label']))->values(),
            'max_file_mb' => (int) config('buildingprojects.max_file_mb'),
        ]);
    }

    public function show(Request $request): JsonResponse
    {
        return $this->detail($this->user($request), $this->id($request));
    }

    public function file(Request $request): StreamedResponse
    {
        $user = $this->user($request);
        foreach ($this->documents->versions($this->documents->find($user->company, $user->contractor, $this->id($request))) as $v) {
            if ($v->number === (int) $request->route('version')) {
                return $this->files->response($v->path, $v->file_name);
            }
        }
        abort(404);
    }

    public function store(ContractorDepositRequest $request): JsonResponse
    {
        $user = $this->user($request);

        return $this->depositing($user, fn (): JsonResponse => $this->detail($user, $this->circuits->depositAsContractor(
            $user, [...$request->safe()->only(['project_id', 'type_id', 'name']), 'amount' => $request->amount()], $this->upload($request),
        ), 201));
    }

    public function addVersion(ContractorDepositRequest $request): JsonResponse
    {
        $user = $this->user($request);
        $id = $this->id($request);
        $this->documents->find($user->company, $user->contractor, $id);

        return $this->depositing($user, function () use ($user, $request, $id): JsonResponse {
            $this->circuits->newVersionAsContractor($user, $id, (int) $request->validated('step'), (int) $request->validated('after'), $request->amount(), $this->upload($request));

            return $this->detail($user, $id);
        });
    }

    public function accept(PortalAnswerRequest $request): JsonResponse
    {
        return $this->answer($request, false);
    }

    public function refuse(PortalAnswerRequest $request): JsonResponse
    {
        return $this->answer($request, true);
    }

    private function answer(PortalAnswerRequest $request, bool $refusing): JsonResponse
    {
        $user = $this->user($request);
        $id = $this->id($request);
        $this->documents->find($user->company, $user->contractor, $id);
        try {
            $this->circuits->answerAsContractor($user, $id, (int) $request->validated('step'), (int) $request->validated('version'), $refusing, $request->validated('comment'));
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 409);
        }

        return $this->detail($user, $id);
    }

    /** @param  Closure(): JsonResponse  $deposit */
    private function depositing(ContractorUser $user, Closure $deposit): JsonResponse
    {
        if (RateLimiter::hit("building-projects:deposits:{$user->account}", 86400) > (int) config('buildingprojects.deposits_per_day')) {
            return response()->json(['message' => 'too_many_files'], 429);
        }
        try {
            return $deposit();
        } catch (DomainException $e) {
            return response()->json(['message' => $e->getMessage()], 409);
        }
    }

    private function user(Request $request): ContractorUser
    {
        $user = $request->attributes->get(ContractorUser::class);
        abort_unless($user instanceof ContractorUser, 401);

        return $user;
    }

    private function id(Request $request): int
    {
        return (int) $request->route('id');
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
        $pending = $this->documents->pending($d);
        $version = $this->documents->versions($d)[0] ?? null;
        $handover = $this->documents->handover($d);

        return [
            'id' => $d->id,
            'name' => $d->name,
            'type' => $d->type->label,
            'project' => $d->project->name,
            'lots' => $d->project->lots->where('contractor_id', $d->contractor_id)->pluck('label')->values(),
            'amount' => $version?->amount,
            'currency' => $d->currency,
            'version' => $version?->number,
            'state' => $this->documents->state($d),
            'pending' => $pending === null ? null : [
                'step' => $pending->id, 'action' => $pending->action, 'request' => $pending->request,
                // The latest of all: what an answer or a new version comes after.
                'version' => $d->versions->max('number'), 'due_on' => $pending->dueOn()?->toDateString(),
            ],
            'handover' => $handover === null ? null : [
                'label' => $handover->label, 'version' => $handover->version, 'comment' => $handover->comment, 'at' => $handover->decided_at?->toIso8601String(),
            ],
            'closing_note' => $d->state === 'dropped' ? $d->closing_note : null,
        ];
    }

    private function detail(ContractorUser $user, int $id, int $status = 200): JsonResponse
    {
        $d = $this->documents->find($user->company, $user->contractor, $id);

        return response()->json(['company' => $user->companyName, 'document' => [
            ...$this->summary($d),
            'answers' => array_map(fn (DocumentStep $s): array => [
                ...$s->only(['id', 'action', 'state', 'version']), 'at' => $s->decided_at?->toIso8601String(),
                // Recorded by the office: the remark is theirs.
                'own' => $s->channel === 'portal', 'comment' => $s->channel === 'portal' ? $s->comment : null,
            ], $this->documents->answers($d)),
            'versions' => array_map(fn (DocumentVersion $v): array => [
                ...$v->only(['number', 'amount', 'file_name']), 'shown' => FileStore::shown($v->path), 'at' => $v->created_at->toIso8601String(),
            ], $this->documents->versions($d)),
        ]], $status);
    }
}
