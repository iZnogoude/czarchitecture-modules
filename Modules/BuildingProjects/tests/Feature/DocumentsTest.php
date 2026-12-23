<?php

/*
 * Documents through the HTTP API, in the real host: circuit, versions, private files,
 * settings of the types, isolation between companies.
 */

use App\Domains\Contacts\Models\Customer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Modules\BuildingProjects\Lifecycle\DataCleanup;
use Tests\TestCase;

use function Pest\Laravel\deleteJson;
use function Pest\Laravel\get;
use function Pest\Laravel\getJson;
use function Pest\Laravel\post;
use function Pest\Laravel\postJson;
use function Pest\Laravel\putJson;
use function Pest\Laravel\travel;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

const DOCS = '/api/v1/building-projects';
const PDF = "%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n";

/** A real file on disk: Laravel's fakes do not have their content inspected. */
function bpd_file(string $name = 'quote.pdf', string $content = PDF): UploadedFile
{
    $path = tempnam(sys_get_temp_dir(), 'bpd');
    file_put_contents($path, $content);

    return new UploadedFile($path, $name, 'application/pdf', null, true);
}

function bpd_send(string $url, array $fields)
{
    return post(DOCS.$url, $fields, ['Accept' => 'application/json']);
}

function bpd_create(array $fields = [])
{
    $t = test();

    return bpd_send('/documents', ['project_id' => $t->project, 'type_id' => $t->types[0]['id'], 'contractor_id' => $t->contractor, 'name' => 'Quote 101', 'amount' => '18400.50', 'file' => bpd_file(), ...$fields]);
}

function bpd_doc(int $id): array
{
    return getJson(DOCS."/documents/{$id}")->assertOk()->json('document');
}

function bpd_current(int $id): ?array
{
    return collect(bpd_doc($id)['steps'])->firstWhere('state', 'current');
}

function bpd_decide(int $id, string $verb = 'accept', array $answer = [])
{
    return postJson(DOCS."/documents/{$id}/steps/".bpd_current($id)['id']."/{$verb}", $answer);
}

beforeEach(function () {
    travelTo(new DateTimeImmutable('2026-12-23T10:00:00+01:00'));
    Storage::fake('local');
    ['proprietaire' => $this->owner, 'societe' => $this->company] = cz_installation('BuildingProjects');
    cz_agir_en_tant_que($this->owner, $this->company);

    $options = getJson(DOCS.'/options')->json();
    $this->option = $options['types'][1]['id'];
    $this->contractor = postJson(DOCS.'/contractors', ['name' => 'Test Masonry', 'type_id' => $options['types'][0]['id'], 'trade_id' => $options['trades'][0]['id'], 'contacts' => []])->json('contractor.id');
    $this->project = postJson(DOCS.'/projects', ['name' => 'House', 'customer_id' => Customer::factory()->create(['company_id' => $this->company])->id, 'phase' => 'works'])->json('project.id');
    Mail::fake();
    postJson(DOCS."/projects/{$this->project}/lots", ['contractor_id' => $this->contractor, 'label' => 'Walls'])->assertCreated();
    $this->types = getJson(DOCS.'/document-types')->assertOk()->json('types');
});

it('starts with usual types, once', function () {
    expect(array_column($this->types, 'label'))->toBe(['Contractor quote', 'Contractor invoice', 'Specifications', 'Drawing'])
        ->and($this->types[0]['steps'])->toHaveCount(4)->and($this->types[0]['needs_contractor'])->toBeTrue()->and($this->types[3]['steps'])->toBe([]);
    getJson(DOCS.'/document-types')->assertJsonCount(4, 'types');
});

it('takes a quote from deposit to the end, with who, when, how and which version', function () {
    $id = bpd_create()->assertCreated()->assertJsonPath('document.amount', 1840050)->assertJsonPath('document.version', 1)->json('document.id');
    getJson(DOCS.'/documents')->assertJsonPath('counts', ['mine' => 1, 'others' => 0, 'closed' => 0])->assertJsonPath('documents.0.step.actor', 'office');

    bpd_decide($id)->assertOk();
    getJson(DOCS.'/documents?view=others')->assertJsonCount(1, 'documents')->assertJsonPath('documents.0.step.actor', 'customer')->assertJsonPath('documents.0.step.untold', false);
    bpd_decide($id)->assertConflict()->assertJsonPath('message', 'customer_answers');
    bpd_decide($id, 'refuse', ['comment' => 'X', 'channel' => 'phone'])->assertConflict()->assertJsonPath('message', 'customer_answers');

    // Someone without a portal: the office records what they said.
    $step = bpd_current($id)['id'];
    putJson(DOCS."/documents/{$id}/steps/{$step}", ['label' => 'Advice', 'actor' => 'type', 'actor_type_id' => $this->option, 'action' => 'decision', 'reason' => 'Engineer first'])->assertOk();
    bpd_decide($id)->assertUnprocessable()->assertJsonPath('errors.channel.0', 'required');
    bpd_decide($id, 'accept', ['channel' => 'portal'])->assertJsonPath('errors.channel.0', 'invalid');
    bpd_send("/documents/{$id}/steps/{$step}/accept", ['channel' => 'email', 'comment' => 'Go ahead', 'file' => bpd_file('answer.pdf')])->assertOk();
    bpd_decide($id)->assertOk()->assertJsonPath('document.state', 'done');

    $approval = bpd_doc($id)['steps'][2];
    expect($approval)->toMatchArray(['state' => 'done', 'version' => 1, 'channel' => 'email', 'comment' => 'Go ahead', 'proof_name' => 'answer.pdf', 'decided_by' => $this->owner->name]);
    expect(array_column(bpd_doc($id)['events'], 'kind'))->toBe(['handed_over', 'accepted', 'step_changed', 'notified', 'accepted', 'version']);
    get(DOCS."/documents/{$id}/steps/{$step}/proof")->assertOk()->assertHeader('content-type', 'application/pdf');
    getJson(DOCS.'/documents?view=closed')->assertJsonCount(1, 'documents');
    getJson(DOCS."/documents?project_id={$this->project}")->assertJsonCount(1, 'documents');
});

it('refuses with a reason, then follows a second round on a new version', function () {
    $id = bpd_create()->json('document.id');
    bpd_decide($id, 'refuse')->assertJsonPath('errors.comment.0', 'required');
    bpd_decide($id, 'refuse', ['comment' => 'Too much'])->assertOk()->assertJsonPath('document.state', 'refused');
    getJson(DOCS.'/documents')->assertJsonPath('counts.mine', 1);

    postJson(DOCS."/documents/{$id}/restart", ['message' => 'Too high'])->assertOk()->assertJsonPath('document.step.actor', 'contractor');
    bpd_send("/documents/{$id}/versions", ['after' => 1, 'amount' => '17000', 'file' => bpd_file('quote-b.pdf')])->assertOk()
        ->assertJsonPath('document.version', 2)->assertJsonPath('document.amount', 1700000)->assertJsonPath('document.versions.1.amount', 1840050);
    expect(bpd_current($id))->toMatchArray(['actor' => 'office', 'round' => 2]);
});

it('takes the same decision or the same version only once', function () {
    $id = bpd_create()->json('document.id');
    $step = bpd_current($id)['id'];

    postJson(DOCS."/documents/{$id}/steps/{$step}/accept")->assertOk();
    postJson(DOCS."/documents/{$id}/steps/{$step}/accept")->assertConflict()->assertJsonPath('message', 'not_current');

    bpd_send("/documents/{$id}/versions", ['after' => 1, 'file' => bpd_file()])->assertOk();
    bpd_send("/documents/{$id}/versions", ['after' => 1, 'file' => bpd_file()])->assertConflict()->assertJsonPath('message', 'changed');
    expect(Storage::disk('local')->allFiles())->toHaveCount(2); // the refused file is not kept
});

it('changes the steps of one document, with a reason, and not its type', function () {
    $id = bpd_create()->json('document.id');
    $other = bpd_create()->json('document.id');
    $current = bpd_current($id)['id'];
    $new = ['label' => 'Advice', 'actor' => 'type', 'actor_type_id' => $this->option, 'action' => 'decision', 'days' => 5];

    postJson(DOCS."/documents/{$id}/steps", $new)->assertJsonPath('errors.reason.0', 'required');
    postJson(DOCS."/documents/{$id}/steps", [...$new, 'before' => $current, 'reason' => 'Doubt'])->assertOk()
        ->assertJsonPath('document.step.label', 'Advice')->assertJsonPath('document.step.due_on', '2026-12-28')->assertJsonPath('document.step.late', false);
    travel(6)->days();
    getJson(DOCS.'/documents?view=others')->assertJsonPath('documents.0.step.late', true);

    $advice = bpd_current($id)['id'];
    putJson(DOCS."/documents/{$id}/steps/{$advice}", ['label' => 'Opinion', 'actor' => 'office', 'action' => 'task', 'reason' => 'Simpler'])->assertOk()
        ->assertJsonPath('document.step', ['label' => 'Opinion', 'actor' => 'office', 'actor_label' => null, 'due_on' => null, 'late' => false, 'untold' => false]);
    deleteJson(DOCS."/documents/{$id}/steps/{$advice}")->assertJsonPath('errors.reason.0', 'required');
    deleteJson(DOCS."/documents/{$id}/steps/{$advice}", ['reason' => 'Useless'])->assertOk()->assertJsonPath('document.step.label', 'Review and hand over to the customer');
    deleteJson(DOCS."/documents/{$id}/steps/".bpd_doc($id)['steps'][0]['id'], ['reason' => 'X'])->assertConflict()->assertJsonPath('message', 'step_locked');

    expect(array_slice(array_column(bpd_doc($id)['events'], 'kind'), 0, 3))->toBe(['step_removed', 'step_changed', 'step_added']);
    expect(bpd_doc($other)['steps'])->toHaveCount(4)->and(getJson(DOCS.'/document-types')->json('types.0.steps'))->toHaveCount(4);

    postJson(DOCS."/documents/{$id}/steps/".bpd_doc($other)['steps'][1]['id'].'/accept')->assertConflict(); // a step of another document
});

it('files a document without steps, takes its versions, drops it', function () {
    $id = bpd_create(['type_id' => $this->types[3]['id'], 'contractor_id' => null])->assertCreated()
        ->assertJsonPath('document.state', 'filed')->assertJsonPath('document.contractor', null)->json('document.id');
    postJson(DOCS."/documents/{$id}/steps", ['label' => 'X', 'actor' => 'office', 'action' => 'task', 'reason' => 'Y'])->assertConflict();
    bpd_send("/documents/{$id}/versions", ['after' => 1, 'file' => bpd_file()])->assertOk()->assertJsonPath('document.state', 'filed');
    postJson(DOCS."/documents/{$id}/drop")->assertOk()->assertJsonPath('document.state', 'dropped');
    postJson(DOCS."/documents/{$id}/drop")->assertConflict();
});

it('checks what a new document refers to', function () {
    bpd_create(['contractor_id' => null])->assertJsonPath('errors.contractor_id.0', 'required');
    bpd_create(['contractor_id' => 999])->assertJsonPath('errors.contractor_id.0', 'invalid');
    bpd_create(['project_id' => 999])->assertJsonPath('errors.project_id.0', 'invalid');
    bpd_create(['type_id' => 999])->assertJsonPath('errors.type_id.0', 'invalid');
    bpd_create(['name' => ''])->assertJsonPath('errors.name.0', 'required');
    bpd_create(['amount' => '12,5'])->assertJsonPath('errors.amount.0', 'number');
    bpd_create(['file' => null])->assertJsonPath('errors.file.0', 'required');
    expect(Storage::disk('local')->allFiles())->toBe([])->and(DB::table('bpr_documents')->count())->toBe(0);

    $filed = bpd_create(['type_id' => $this->types[2]['id']])->assertCreated()->json('document.id');
    postJson(DOCS."/documents/{$filed}/steps", ['label' => 'X', 'actor' => 'contractor', 'action' => 'task', 'reason' => 'Y'])->assertJsonPath('errors.actor.0', 'no_contractor');
});

it('refuses dangerous, disguised, empty or oversized files', function (string $name, string $content, string $code) {
    config(['buildingprojects.max_file_mb' => 1]);
    bpd_create(['file' => bpd_file($name, $content)])->assertUnprocessable()->assertJsonPath('errors.file.0', $code);
    expect(Storage::disk('local')->allFiles())->toBe([]);
})->with([
    'page' => ['page.html', '<html><script>alert(1)</script></html>', 'file_type'],
    'svg' => ['logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>', 'file_type'],
    'php' => ['shell.php', '<?php echo 1;', 'file_type'],
    'page named pdf' => ['quote.pdf', '<!DOCTYPE html><html><body>x</body></html>', 'file_type'],
    'page named docx' => ['quote.docx', '<!DOCTYPE html><html><body>x</body></html>', 'file_type'],
    'no extension' => ['quote', PDF, 'file_type'],
    'empty' => ['quote.pdf', '', 'file_empty'],
    'too big' => ['quote.pdf', PDF.str_repeat('x', 1024 * 1024), 'file_too_big'],
]);

it('keeps files private and gives them back as they were', function () {
    $id = bpd_create(['file' => bpd_file("..\\..\\Devis été\u{202E} n°1.pdf")])->assertCreated()->assertJsonPath('document.versions.0.shown', 'pdf')
        ->assertJsonPath('document.versions.0.sha256', hash('sha256', PDF))->json('document.id');

    $path = DB::table('bpr_document_versions')->value('path');
    expect($path)->toMatch("#^building-projects/{$this->company}/[A-Za-z0-9]{40}\.pdf$#")->and(bpd_doc($id)['versions'][0])->not->toHaveKey('path');

    $file = get(DOCS."/documents/{$id}/versions/1/file")->assertOk()->assertHeader('x-content-type-options', 'nosniff');
    expect($file->streamedContent())->toBe(PDF)->and($file->headers->get('content-disposition'))->toStartWith('inline')->not->toContain('..');
    getJson(DOCS."/documents/{$id}/versions/2/file")->assertNotFound();
    getJson(DOCS."/documents/{$id}/steps/".bpd_current($id)['id'].'/proof')->assertNotFound();

    $dwg = bpd_create(['file' => bpd_file('plan.DWG', "AC1032\0\0\0")])->assertCreated()->assertJsonPath('document.versions.0.shown', null)->json('document.id');
    expect(get(DOCS."/documents/{$dwg}/versions/1/file")->headers->get('content-disposition'))->toStartWith('attachment');

    app(DataCleanup::class)->cleanup();
    expect(Storage::disk('local')->allFiles())->toBe([]);
});

it('lets the company set its types and steps', function () {
    $step = ['label' => 'Advice', 'actor' => 'type', 'actor_type_id' => $this->option, 'action' => 'decision', 'days' => 3];
    $id = postJson(DOCS.'/document-types', ['label' => 'Report', 'from_contractor' => false, 'steps' => [$step]])->assertCreated()
        ->assertJsonPath('type.steps.0.days', 3)->assertJsonPath('type.needs_contractor', false)->json('type.id');
    deleteJson(DOCS."/options/{$this->option}")->assertConflict(); // named by a step

    putJson(DOCS."/document-types/{$id}", ['label' => 'Report', 'from_contractor' => false, 'steps' => [['label' => 'Send', 'actor' => 'contractor', 'action' => 'deposit'], $step]])
        ->assertOk()->assertJsonCount(2, 'type.steps')->assertJsonPath('type.needs_contractor', true);

    $save = fn (array $f) => postJson(DOCS.'/document-types', ['label' => 'New', 'from_contractor' => false, 'steps' => [], ...$f]);
    $save(['label' => 'Report'])->assertJsonPath('errors.label.0', 'duplicate');
    expect($save(['steps' => [[...$step, 'actor_type_id' => null]]])->json('errors'))->toBe(['steps.0.actor_type_id' => ['required']]);
    expect($save(['steps' => [[...$step, 'actor' => 'nobody', 'actor_type_id' => null]]])->json('errors'))->toBe(['steps.0.actor' => ['invalid']]);
    expect($save(['steps' => [[...$step, 'days' => 0]]])->json('errors'))->toBe(['steps.0.days' => ['number']]);

    deleteJson(DOCS."/document-types/{$id}")->assertNoContent();
    bpd_create();
    deleteJson(DOCS.'/document-types/'.$this->types[0]['id'])->assertConflict()->assertJsonPath('message', 'type_in_use');
});

it('freezes and hides the documents of an archived project', function () {
    $id = bpd_create()->json('document.id');
    postJson(DOCS."/projects/{$this->project}/archive")->assertNoContent();

    bpd_decide($id)->assertConflict()->assertJsonPath('message', 'project_archived');
    bpd_create()->assertJsonPath('errors.project_id.0', 'invalid');
    getJson(DOCS.'/documents')->assertJsonPath('counts.mine', 0);
    getJson(DOCS."/documents/{$id}")->assertOk()->assertJsonPath('document.project.archived', true);
});

it('hides documents, files and types from another company', function () {
    $id = bpd_create()->json('document.id');
    $step = bpd_current($id)['id'];
    $type = $this->types[0]['id'];
    $other = postJson('/api/v1/companies', ['name' => 'Other firm', 'currency' => DB::table('currencies')->where('code', 'EUR')->value('id'), 'address' => ['country_id' => DB::table('countries')->value('id')]])->json('data.id');
    cz_agir_en_tant_que($this->owner, (int) $other);

    getJson(DOCS.'/documents')->assertJsonPath('counts.mine', 0);
    getJson(DOCS."/documents?project_id={$this->project}")->assertJsonCount(0, 'documents');
    foreach (['', '/versions/1/file', "/steps/{$step}/proof"] as $path) {
        getJson(DOCS."/documents/{$id}{$path}")->assertNotFound();
    }
    $change = ['label' => 'X', 'actor' => 'office', 'action' => 'task', 'reason' => 'Y'];
    postJson(DOCS."/documents/{$id}/steps/{$step}/accept")->assertNotFound();
    postJson(DOCS."/documents/{$id}/steps/{$step}/refuse", ['comment' => 'X'])->assertNotFound();
    postJson(DOCS."/documents/{$id}/restart")->assertNotFound();
    postJson(DOCS."/documents/{$id}/drop")->assertNotFound();
    postJson(DOCS."/documents/{$id}/steps", $change)->assertNotFound();
    putJson(DOCS."/documents/{$id}/steps/{$step}", $change)->assertNotFound();
    deleteJson(DOCS."/documents/{$id}/steps/{$step}", ['reason' => 'X'])->assertNotFound();
    bpd_send("/documents/{$id}/versions", ['after' => 1, 'file' => bpd_file()])->assertNotFound();
    bpd_create()->assertJsonPath('errors.project_id.0', 'invalid');
    putJson(DOCS."/document-types/{$type}", ['label' => 'Stolen', 'from_contractor' => false, 'steps' => []])->assertNotFound();
    deleteJson(DOCS."/document-types/{$type}")->assertNotFound();
    postJson(DOCS.'/document-types', ['label' => 'X', 'from_contractor' => false, 'steps' => [[...$change, 'actor' => 'type', 'actor_type_id' => $this->option]]])
        ->assertUnprocessable();
});
