<?php

/*
 * The contractors' portal: access, what each one sees and can do, who is told. The
 * isolation tests go through every route, so that a new one cannot be forgotten.
 */

use App\Domains\Contacts\Models\Customer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Routing\RouteCollection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Testing\TestResponse;
use Laravel\Sanctum\Sanctum;
use Modules\BuildingProjects\Http\Middleware\RequireContractor;
use Modules\BuildingProjects\Mail\NoticeMail;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Services\Accounts;
use Tests\TestCase;

use function Pest\Laravel\deleteJson;
use function Pest\Laravel\get;
use function Pest\Laravel\getJson;
use function Pest\Laravel\post;
use function Pest\Laravel\postJson;
use function Pest\Laravel\putJson;
use function Pest\Laravel\travel;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

const BUREAU = '/api/v1/building-projects';
const SECRET = 'correct horse battery';

function bpc_file(string $name = 'quote.pdf', ?string $content = null): UploadedFile
{
    $path = tempnam(sys_get_temp_dir(), 'bpc');
    file_put_contents($path, $content ?? "%PDF-1.4\n%{$name}\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n");

    return new UploadedFile($path, $name, 'application/pdf', null, true);
}

/** A request of the contractor's browser: the guard reads the session again, as in real life. */
function bpc(string $path, ?array $fields = null, ?string $slug = null): TestResponse
{
    Auth::forgetGuards();
    $url = '/api/v1/'.($slug ?? test()->slug).'/customer/building-projects/contractor/'.$path;

    $response = $fields === null ? getJson($url) : post($url, $fields, ['Accept' => 'application/json']);
    // Each request is a process of its own in real life: what it put off has run, once.
    (new ReflectionProperty(app(), 'terminatingCallbacks'))->setValue(app(), []);

    return $response;
}

function bpc_office(): void
{
    Auth::forgetGuards();
    cz_agir_en_tant_que(test()->owner, test()->company);
}

/** The address of the button in the last email to someone. */
function bpc_link(string $to): string
{
    $mail = Mail::sent(NoticeMail::class, fn (NoticeMail $m): bool => $m->hasTo($to))->last();
    preg_match('/href="([^"]+)"/', $mail->render(), $found);

    return html_entity_decode($found[1]);
}

function bpc_token(string $to): string
{
    return explode('#', bpc_link($to))[1];
}

/** A contractor on the project, with one contact. */
function bpc_contractor(string $name, string $email): array
{
    $options = getJson(BUREAU.'/options')->json();
    $c = postJson(BUREAU.'/contractors', ['name' => $name, 'type_id' => $options['types'][0]['id'], 'trade_id' => $options['trades'][0]['id'], 'contacts' => [['name' => "Boss of {$name}", 'email' => $email]]])->assertCreated()->json('contractor');
    postJson(BUREAU.'/projects/'.test()->project.'/lots', ['contractor_id' => $c['id'], 'label' => "Lot of {$name}"])->assertCreated();

    return ['id' => $c['id'], 'contact' => $c['contacts'][0]['id'], 'email' => $email, 'name' => $name];
}

function bpc_open(array $contractor): void
{
    bpc_office();
    postJson(BUREAU."/contractors/{$contractor['id']}/contacts/{$contractor['contact']}/access")->assertOk();
    bpc('password', ['token' => bpc_token($contractor['email']), 'password' => SECRET])->assertNoContent();
}

function bpc_sign_in(array $contractor, string $password = SECRET): TestResponse
{
    return bpc('sign-in', ['email' => $contractor['email'], 'password' => $password]);
}

function bpc_deposit(array $fields = []): TestResponse
{
    return bpc('documents', ['project_id' => test()->project, 'type_id' => test()->quote, 'name' => 'Quote 101', 'amount' => '18400.50', 'file' => bpc_file(), ...$fields]);
}

function bpc_doc(int $id): array
{
    bpc_office();

    return getJson(BUREAU."/documents/{$id}")->assertOk()->json('document');
}

function bpc_current(int $id): array
{
    return collect(bpc_doc($id)['steps'])->firstWhere('state', 'current');
}

/** The office accepts, then the customer: the approval is ready to be handed over. */
function bpc_until_handover(int $id): void
{
    postJson(BUREAU."/documents/{$id}/steps/".bpc_current($id)['id'].'/accept', ['comment' => 'Internal remark'])->assertOk();
    bpc_customer($id, 'accept');
}

function bpc_customer(int $id, string $verb): void
{
    $step = bpc_current($id);
    $version = bpc_doc($id)['version'];
    Auth::forgetGuards();
    Sanctum::actingAs(test()->customer, ['*'], 'customer');
    postJson('/api/v1/'.test()->slug."/customer/building-projects/documents/{$id}/{$verb}", ['step' => $step['id'], 'version' => $version, 'comment' => 'Customer remark'])->assertOk();
}

beforeEach(function () {
    Storage::fake('local');
    Mail::fake();
    ['proprietaire' => $this->owner, 'societe' => $this->company] = cz_installation('BuildingProjects');
    config(['app.url' => 'https://office.test', 'invoiceshelf.customer_portal.url' => null]);
    bpc_office();
    $this->slug = DB::table('companies')->where('id', $this->company)->value('slug');
    $this->customer = Customer::factory()->create(['company_id' => $this->company, 'name' => 'Mrs Secret', 'email' => 'secret@example.test', 'enable_portal' => true]);
    $this->project = postJson(BUREAU.'/projects', ['name' => 'House', 'address' => '1 Test Street', 'customer_id' => $this->customer->id, 'phase' => 'works'])->json('project.id');
    $types = getJson(BUREAU.'/document-types')->json('types');
    $this->quote = $types[0]['id'];
    $this->drawing = $types[3]['id'];
    $this->mason = bpc_contractor('Masonry', 'mason@example.test');
    $this->roofer = bpc_contractor('Roofing', 'roofer@example.test');
});

it('invites a contact, who chooses a password once and is signed in', function () {
    postJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertOk()
        ->assertJsonPath('contractor.contacts.0.access.state', 'invited');
    expect(bpc_link('mason@example.test'))->toStartWith("https://office.test/{$this->slug}/customer/contractors/password#");
    $token = bpc_token('mason@example.test');
    expect(DB::table('bpr_accounts')->value('token'))->toBe(hash('sha256', $token))->not->toBe($token);
    postJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertConflict()->assertJsonPath('message', 'just_notified');

    bpc('home')->assertUnauthorized();
    bpc('link', ['token' => $token])->assertOk()->assertExactJson(['email' => 'mason@example.test', 'name' => 'Boss of Masonry']);
    bpc('password', ['token' => $token, 'password' => 'short'])->assertUnprocessable()->assertJsonPath('errors.password.0', 'password_short');
    bpc('password', ['token' => $token, 'password' => 'aaaaaaaaaaaaaa'])->assertJsonPath('errors.password.0', 'password_simple');
    bpc('password', ['token' => $token, 'password' => str_repeat('abcdefgh', 10)])->assertJsonPath('errors.password.0', 'password_long');
    bpc('password', ['token' => $token, 'password' => "abcdefgh\0ijklmn"])->assertJsonPath('errors.password.0', 'password_short');
    bpc('password', ['token' => $token, 'password' => SECRET])->assertNoContent();

    bpc('home')->assertOk()->assertJsonPath('user', ['name' => 'Boss of Masonry', 'contractor' => 'Masonry'])
        ->assertJsonPath('projects', [['id' => $this->project, 'name' => 'House', 'address' => '1 Test Street', 'lots' => ['Lot of Masonry']]])
        ->assertJsonCount(2, 'types');
    bpc('password', ['token' => $token, 'password' => 'another good one'])->assertConflict()->assertJsonPath('message', 'dead_link');
    bpc('link', ['token' => $token])->assertConflict();
    bpc_office();
    getJson(BUREAU."/contractors/{$this->mason['id']}")->assertJsonPath('contractor.contacts.0.access.state', 'active')->assertDontSee('password');
});

it('refuses an expired link', function () {
    postJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertOk();
    travel(7)->days();
    travel(1)->minutes();
    bpc('password', ['token' => bpc_token('mason@example.test'), 'password' => SECRET])->assertConflict();
    bpc_office();
    getJson(BUREAU."/contractors/{$this->mason['id']}")->assertJsonPath('contractor.contacts.0.access.state', 'expired');
});

it('says when the invitation cannot be sent', function () {
    $access = fn (array $c) => postJson(BUREAU."/contractors/{$c['id']}/contacts/{$c['contact']}/access");
    $access(['id' => $this->mason['id'], 'contact' => $this->roofer['contact']])->assertNotFound();
    putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => [['id' => $this->mason['contact'], 'name' => 'No mail', 'email' => null]]])->assertOk();
    $access($this->mason)->assertConflict()->assertJsonPath('message', 'contact_no_email');
    $access($this->roofer)->assertOk();
    putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => [['id' => $this->mason['contact'], 'name' => 'Same', 'email' => 'Roofer@Example.test']]])->assertOk();
    $access($this->mason)->assertConflict()->assertJsonPath('message', 'email_used');

    putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => [['id' => $this->mason['contact'], 'name' => 'Broken', 'email' => 'broken@example.test']]])->assertOk();
    Mail::shouldReceive('to')->andThrow(new RuntimeException('mail server down'));
    $access($this->mason)->assertConflict()->assertJsonPath('message', 'invitation_not_sent');
    getJson(BUREAU."/contractors/{$this->mason['id']}")->assertJsonPath('contractor.contacts.0.access.state', 'expired');
});

function bpc_body(array $contractor): array
{
    $c = getJson(BUREAU."/contractors/{$contractor['id']}")->json('contractor');

    return ['name' => $c['name'], 'type_id' => $c['type']['id'], 'trade_id' => $c['trade']['id']];
}

it('answers the same to an unknown address and to a wrong password, and slows down attempts', function () {
    bpc_open($this->mason);
    bpc('sign-out', [])->assertNoContent();
    bpc('home')->assertUnauthorized();

    $wrong = bpc_sign_in($this->mason, 'not the password')->assertConflict();
    $unknown = bpc('sign-in', ['email' => 'nobody@example.test', 'password' => SECRET])->assertConflict();
    expect($wrong->getContent())->toBe($unknown->getContent());
    bpc('sign-in', ['email' => ['a'], 'password' => ['b']])->assertConflict();

    bpc('sign-in', ['email' => ' MASON@example.test ', 'password' => SECRET])->assertNoContent();
    bpc('sign-out', []);
    foreach (range(1, 5) as $ignored) {
        bpc_sign_in($this->mason, 'not the password')->assertConflict();
    }
    bpc_sign_in($this->mason)->assertStatus(429)->assertJsonPath('message', 'too_many');
    travel(2)->minutes();
    bpc_sign_in($this->mason)->assertNoContent();
});

it('resets a forgotten password, without telling who has an access, and ends the sessions open', function () {
    bpc_open($this->mason);
    $old = session()->get(RequireContractor::SESSION_KEY);
    bpc('forgot', ['email' => 'nobody@example.test'])->assertNoContent();
    bpc('forgot', ['email' => 'roofer@example.test'])->assertNoContent();
    Mail::assertSentCount(1);

    bpc('forgot', ['email' => 'mason@example.test'])->assertNoContent();
    Mail::assertSentCount(2);
    $token = bpc_token('mason@example.test');
    bpc('home')->assertOk();
    bpc('password', ['token' => $token, 'password' => 'a brand new one'])->assertNoContent();
    bpc('home')->assertOk();
    session()->put(RequireContractor::SESSION_KEY, $old);
    bpc('home')->assertUnauthorized();
    bpc_sign_in($this->mason)->assertConflict();

    bpc('forgot', ['email' => 'mason@example.test']);
    travel(61)->minutes();
    bpc('password', ['token' => bpc_token('mason@example.test'), 'password' => SECRET])->assertConflict();
});

it('limits the requests for a new password', function () {
    foreach (range(1, 3) as $ignored) {
        bpc('forgot', ['email' => 'mason@example.test'])->assertNoContent();
    }
    bpc('forgot', ['email' => 'mason@example.test'])->assertStatus(429);
});

it('stops at once when the access is cut, the address changed, the contact removed or the contractor archived', function (string $how) {
    bpc_open($this->mason);
    bpc('home')->assertOk();
    bpc_office();
    match ($how) {
        'cut' => deleteJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertOk()->assertJsonPath('contractor.contacts.0.access.state', 'cut'),
        'address' => putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => [['id' => $this->mason['contact'], 'name' => 'Other', 'email' => 'other@example.test']]])->assertOk()->assertJsonPath('contractor.contacts.0.access', null),
        'removed' => putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => []])->assertOk(),
        'archived' => DB::table('bpr_contractors')->where('id', $this->mason['id'])->update(['archived_at' => now()]),
    };
    bpc('home')->assertUnauthorized();
    bpc_sign_in($this->mason)->assertConflict();
    bpc('forgot', ['email' => 'mason@example.test'])->assertNoContent();
    Mail::assertSentCount(1);
})->with(['cut', 'address', 'removed', 'archived']);

it('keeps the access when the rest of the contact changes, and gives it back after a cut', function () {
    bpc_open($this->mason);
    bpc_office();
    putJson(BUREAU."/contractors/{$this->mason['id']}", [...bpc_body($this->mason), 'contacts' => [['id' => $this->mason['contact'], 'name' => 'New Name', 'email' => 'Mason@example.test', 'phone' => '1']]])->assertOk();
    bpc('home')->assertOk()->assertJsonPath('user.name', 'New Name');
    bpc_office();
    postJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertConflict()->assertJsonPath('message', 'already_active');
    deleteJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertOk();
    bpc_open($this->mason);
    bpc('home')->assertOk();
});

it('runs a quote to the approval, in two rounds, telling each one what concerns them', function () {
    bpc_open($this->mason);
    $id = bpc_deposit()->assertCreated()->assertJsonPath('document.state', 'with_office')->assertJsonPath('document.amount', 1840050)->json('document.id');
    Mail::assertSent(NoticeMail::class, fn (NoticeMail $m): bool => $m->hasTo($this->owner->email) && $m->hasSubject('Document from Boss of Masonry (Masonry): Quote 101'));
    $doc = bpc_doc($id);
    expect($doc['step']['actor'])->toBe('office')->and($doc['steps'][0])->toMatchArray(['state' => 'done', 'channel' => 'portal', 'decided_by' => 'Boss of Masonry (Masonry)'])
        ->and($doc['versions'][0]['user_name'])->toBe('Boss of Masonry (Masonry)')->and($doc['contractor']['id'])->toBe($this->mason['id']);

    postJson(BUREAU."/documents/{$id}/steps/{$doc['steps'][1]['id']}/accept", ['comment' => 'Internal remark'])->assertOk();
    bpc("documents/{$id}")->assertOk()->assertJsonPath('document.state', 'with_customer')->assertDontSee('Secret')->assertDontSee('Internal remark');
    bpc_customer($id, 'refuse');
    bpc("documents/{$id}")->assertOk()->assertJsonPath('document.state', 'with_office')->assertDontSee('Customer remark')->assertDontSee('Secret');

    bpc_office();
    postJson(BUREAU."/documents/{$id}/restart")->assertUnprocessable()->assertJsonPath('errors.message.0', 'required');
    expect(bpc_doc($id)['state'])->toBe('refused');
    postJson(BUREAU."/documents/{$id}/restart", ['message' => 'Remove the gate, please'])->assertOk()
        ->assertJsonPath('document.contractor_turn.access', 'open')->assertJsonPath('document.contractor_turn.failed', false)->assertJsonPath('document.events.0.kind', 'contractor_told');
    Mail::assertSent(NoticeMail::class, function (NoticeMail $m) use ($id): bool {
        if (! $m->hasTo('mason@example.test') || ! $m->hasSubject('New version requested: Quote 101')) {
            return false;
        }
        $m->assertSeeInHtml("/{$this->slug}/customer/contractors/documents/{$id}")->assertDontSeeInHtml('gate')->assertDontSeeInHtml('840')->assertDontSeeInHtml('Secret');

        return true;
    });

    $pending = bpc("documents/{$id}")->assertJsonPath('document.state', 'to_correct')->assertJsonPath('document.pending.request', 'Remove the gate, please')->json('document.pending');
    bpc("documents/{$id}/accept", ['step' => $pending['step'], 'version' => 1])->assertConflict();
    bpc("documents/{$id}/versions", ['step' => $pending['step'], 'after' => 2, 'file' => bpc_file()])->assertConflict()->assertJsonPath('message', 'changed');
    bpc("documents/{$id}/versions", ['step' => $pending['step'], 'after' => 1, 'amount' => '17000', 'file' => bpc_file('second.pdf')])->assertOk()
        ->assertJsonPath('document.state', 'with_office')->assertJsonPath('document.version', 2)->assertJsonCount(2, 'document.versions');
    bpc("documents/{$id}/versions", ['step' => $pending['step'], 'after' => 2, 'file' => bpc_file()])->assertConflict();

    bpc_until_handover($id);
    $step = bpc_current($id);
    expect($step['action'])->toBe('handover');
    bpc("documents/{$id}")->assertJsonPath('document.handover', null);
    bpc_office();
    postJson(BUREAU."/documents/{$id}/steps/{$step['id']}/accept", ['comment' => 'Start on Monday'])->assertOk()
        ->assertJsonPath('document.state', 'done')->assertJsonPath('document.contractor_turn.step', $step['id']);
    bpc("documents/{$id}")->assertJsonPath('document.state', 'handed_over')->assertJsonPath('document.handover.comment', 'Start on Monday')
        ->assertJsonPath('document.handover.label', 'Approved to proceed')->assertJsonPath('document.handover.version', 2)->assertDontSee('Customer remark');
    Mail::assertSent(NoticeMail::class, fn (NoticeMail $m): bool => $m->hasTo('mason@example.test') && $m->hasSubject('Approved to proceed: Quote 101'));
    Mail::assertNotSent(NoticeMail::class, fn (NoticeMail $m): bool => $m->hasTo('roofer@example.test'));
});

it('lets the office ask for a new version instead of its own review', function () {
    bpc_open($this->mason);
    $id = bpc_deposit()->json('document.id');
    bpc_office();
    postJson(BUREAU."/documents/{$id}/restart", ['message' => 'The date is missing'])->assertOk()->assertJsonPath('document.state', 'running')->assertJsonPath('document.step.actor', 'contractor');
    bpc("documents/{$id}")->assertJsonPath('document.state', 'to_correct')->assertJsonPath('document.pending.request', 'The date is missing');
});

it('has the contractor answer in the portal, not the office', function () {
    bpc_open($this->mason);
    bpc_office();
    $type = postJson(BUREAU.'/document-types', ['label' => 'Plan to check', 'from_contractor' => false, 'steps' => [
        ['label' => 'Plan', 'actor' => 'office', 'action' => 'deposit'], ['label' => 'Check', 'actor' => 'contractor', 'action' => 'decision'], ['label' => 'File it', 'actor' => 'office', 'action' => 'task'],
    ]])->assertCreated()->json('type.id');
    $make = fn (array $c): int => post(BUREAU.'/documents', ['project_id' => $this->project, 'type_id' => $type, 'contractor_id' => $c['id'], 'name' => 'Plan', 'file' => bpc_file()], ['Accept' => 'application/json'])->assertCreated()->json('document.id');
    [$first, $second, $without] = [$make($this->mason), $make($this->mason), $make($this->roofer)];
    postJson(BUREAU."/documents/{$first}/steps/".bpc_current($first)['id'].'/accept', ['channel' => 'phone'])->assertConflict()->assertJsonPath('message', 'contractor_answers');
    // No access yet: the office still records what it was told.
    postJson(BUREAU."/documents/{$without}/steps/".bpc_current($without)['id'].'/accept', ['channel' => 'phone'])->assertOk();

    $pending = bpc("documents/{$first}")->assertJsonPath('document.state', 'to_answer')->json('document.pending');
    bpc("documents/{$first}/accept", ['step' => $pending['step'], 'version' => 1, 'comment' => 'Fine'])->assertOk()->assertJsonPath('document.state', 'with_office')->assertJsonPath('document.answers.0.comment', 'Fine');
    $pending = bpc("documents/{$second}")->json('document.pending');
    bpc("documents/{$second}/refuse", ['step' => $pending['step'], 'version' => 1])->assertUnprocessable();
    bpc("documents/{$second}/refuse", ['step' => $pending['step'], 'version' => 1, 'comment' => 'Too thin'])->assertOk()->assertJsonPath('document.state', 'you_refused');
    Mail::assertSent(NoticeMail::class, fn (NoticeMail $m): bool => $m->hasTo($this->owner->email) && $m->hasSubject('Refused by Boss of Masonry (Masonry): Plan'));
});

it('accepts only PDF, JPEG and PNG, on their projects, of their types, up to a number per day', function () {
    bpc_open($this->mason);
    foreach (['a.docx' => 'PK', 'a.dwg' => 'AC1027', 'a.pdf' => '<html><script>1</script></html>', 'a.svg' => '<svg/>', 'a.webp' => 'RIFF', 'a.php' => '<?php'] as $name => $content) {
        bpc_deposit(['file' => bpc_file($name, $content)])->assertUnprocessable()->assertJsonPath('errors.file.0', 'file_type');
    }
    bpc_deposit(['file' => bpc_file('a.pdf', '')])->assertJsonPath('errors.file.0', 'file_empty');
    bpc_deposit(['amount' => '-5'])->assertJsonPath('errors.amount.0', 'number');
    bpc_deposit(['type_id' => $this->drawing])->assertJsonPath('errors.type_id.0', 'invalid');
    bpc_deposit(['project_id' => 999])->assertJsonPath('errors.project_id.0', 'invalid');
    expect(Storage::disk('local')->allFiles())->toBe([]);

    // Whatever the request says, the document is theirs.
    bpc_deposit(['contractor_id' => $this->roofer['id'], 'company_id' => 99])->assertCreated();
    expect(DB::table('bpr_documents')->sole()->contractor_id)->toBe($this->mason['id']);
    config(['buildingprojects.deposits_per_day' => 1]);
    bpc_deposit()->assertStatus(429)->assertJsonPath('message', 'too_many_files');
});

it('closes the project to a contractor removed from it, who still reads what they sent', function () {
    bpc_open($this->mason);
    $id = bpc_deposit()->json('document.id');
    bpc_office();
    postJson(BUREAU."/documents/{$id}/restart", ['message' => 'Again'])->assertOk();
    $step = bpc_current($id)['id'];
    $lot = getJson(BUREAU."/projects/{$this->project}")->json('project.lots.0.id');
    deleteJson(BUREAU."/projects/{$this->project}/lots/{$lot}")->assertOk();

    bpc('home')->assertOk()->assertJsonPath('projects', [])->assertJsonCount(1, 'documents');
    bpc("documents/{$id}")->assertOk()->assertJsonPath('document.pending', null);
    bpc("documents/{$id}/versions", ['step' => $step, 'after' => 1, 'file' => bpc_file()])->assertConflict();
    bpc_deposit()->assertUnprocessable();
    expect(bpc_doc($id)['contractor_turn']['access'])->toBe('off_project');
});

it('tells the contractor that a document stops, only when asked to', function () {
    bpc_open($this->mason);
    [$told, $silent] = [bpc_deposit()->json('document.id'), bpc_deposit()->json('document.id')];
    bpc_office();
    $before = Mail::sent(NoticeMail::class)->count();
    postJson(BUREAU."/documents/{$silent}/drop", ['message' => 'Not for them'])->assertOk();
    expect(Mail::sent(NoticeMail::class)->count())->toBe($before);
    postJson(BUREAU."/documents/{$told}/drop", ['tell' => true, 'message' => 'Another one was chosen'])->assertOk()->assertJsonPath('document.events.0.kind', 'contractor_told');
    bpc("documents/{$told}")->assertJsonPath('document.state', 'dropped')->assertJsonPath('document.closing_note', 'Another one was chosen');
    bpc("documents/{$silent}")->assertJsonPath('document.state', 'dropped')->assertJsonPath('document.closing_note', null)->assertDontSee('Not for them');
});

it('keeps contractors apart on every route', function () {
    bpc_open($this->mason);
    $id = bpc_deposit()->json('document.id');
    $step = bpc_current($id)['id'];
    bpc('sign-out', []);

    // Signed out, then as another contractor of the same project.
    foreach ([401, 404] as $status) {
        if ($status === 404) {
            bpc_open($this->roofer);
        }
        $tried = 0;
        foreach (Route::getRoutes() as $route) {
            if (! str_starts_with((string) $route->getName(), 'building-projects.contractor.') || ! in_array(RequireContractor::class, $route->gatherMiddleware(), true) || ! str_contains($route->uri(), '{id}')) {
                continue;
            }
            $path = str_replace(['{id}', '{version}'], [(string) $id, '1'], explode('/contractor/', $route->uri())[1]);
            $fields = in_array('POST', $route->methods(), true) ? ['step' => $step, 'version' => 1, 'after' => 1, 'comment' => 'x', 'file' => bpc_file()] : null;
            expect(bpc($path, $fields)->status())->toBe($status, "{$route->uri()} as {$status}");
            $tried++;
        }
        expect($tried)->toBe(5);
    }
    bpc('home')->assertOk()->assertJsonPath('documents', [])->assertDontSee('Masonry');
});

it('is no access to anything else, and nobody else enters', function () {
    bpc_open($this->mason);
    Auth::forgetGuards();
    getJson(BUREAU.'/projects')->assertUnauthorized();
    getJson("/api/v1/{$this->slug}/customer/building-projects/documents")->assertUnauthorized();
    getJson("/api/v1/{$this->slug}/customer/me")->assertUnauthorized();
    getJson('/api/v1/bootstrap')->assertUnauthorized();
    expect(Auth::guard('web')->check())->toBeFalse()->and(Auth::guard('customer')->check())->toBeFalse();

    bpc('sign-out', []);
    bpc_office();
    getJson("/api/v1/{$this->slug}/customer/building-projects/contractor/home")->assertUnauthorized();
    Auth::forgetGuards();
    Sanctum::actingAs($this->customer, ['*'], 'customer');
    getJson("/api/v1/{$this->slug}/customer/building-projects/contractor/home")->assertUnauthorized();
    // The same number in the wrong table opens nothing.
    session()->put(Auth::guard(Accounts::GUARD)->getName(), Account::query()->value('id'));
    bpc('home')->assertUnauthorized();
});

it('stays inside its company', function () {
    bpc_open($this->mason);
    $other = DB::table('companies')->insertGetId(['name' => 'Other', 'slug' => 'other', 'unique_hash' => 'x', 'owner_id' => $this->owner->id, 'created_at' => now(), 'updated_at' => now()]);
    bpc('home', slug: 'other')->assertUnauthorized();
    bpc('sign-in', ['email' => 'mason@example.test', 'password' => SECRET], 'other')->assertConflict();
    bpc('home', slug: 'nowhere')->assertUnauthorized();
    bpc('sign-in', ['email' => 'a', 'password' => 'b'], 'nowhere')->assertNotFound();
    bpc('home')->assertOk();

    // A member of the other company cannot invite here.
    bpc_office();
    DB::table('user_company')->insert(['user_id' => $this->owner->id, 'company_id' => $other]);
    postJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access", [], ['company' => (string) $other])->assertStatus(403);
    cz_agir_en_tant_que(cz_membre_sans_permission($this->company), $this->company);
    postJson(BUREAU."/contractors/{$this->roofer['id']}/contacts/{$this->roofer['contact']}/access")->assertForbidden();
    deleteJson(BUREAU."/contractors/{$this->mason['id']}/contacts/{$this->mason['contact']}/access")->assertForbidden();
});

it('serves its own page, locked down, before the customer portal takes the address', function () {
    // The module is installed after the host has started here, and before it in real life: its routes come first.
    [$ours, $others] = collect(Route::getRoutes()->getRoutes())->partition(fn ($r): bool => str_starts_with((string) $r->getName(), 'building-projects.'));
    $routes = new RouteCollection;
    $ours->concat($others)->each(fn ($r) => $routes->add($r));
    Route::setRoutes($routes);

    foreach (['', '/documents/3', '/password'] as $page) {
        $response = get("/{$this->slug}/customer/contractors{$page}")->assertOk()->assertSee('id="contractors"', false)->assertDontSee('InvoiceShelf.start');
        expect($response->headers->get('Content-Security-Policy'))->toContain("default-src 'none'")->toContain("script-src 'self';");
    }
    get('/nowhere/customer/contractors')->assertNotFound();
    get("/{$this->slug}/customer/contractors/assets/contractors.js")->assertOk()->assertHeader('X-Content-Type-Options', 'nosniff');
    get("/{$this->slug}/customer/contractors/assets/init.js")->assertNotFound();
    get("/{$this->slug}/customer/login")->assertDontSee('id="contractors"', false);
});

it('only lets the office hand an approval over, to a contractor', function () {
    $body = fn (string $actor): array => ['label' => "T {$actor}", 'from_contractor' => true, 'steps' => [['label' => 'X', 'actor' => $actor, 'action' => 'handover']]];
    postJson(BUREAU.'/document-types', $body('customer'))->assertUnprocessable()->assertJsonPath('errors', ['steps.0.action' => ['office_only']]);
    postJson(BUREAU.'/document-types', $body('office'))->assertCreated()->assertJsonPath('type.needs_contractor', true);
    $spec = getJson(BUREAU.'/document-types')->json('types.2.id');
    $id = post(BUREAU.'/documents', ['project_id' => $this->project, 'type_id' => $spec, 'name' => 'Spec', 'file' => bpc_file()], ['Accept' => 'application/json'])->json('document.id');
    postJson(BUREAU."/documents/{$id}/steps", ['label' => 'X', 'actor' => 'office', 'action' => 'handover', 'reason' => 'x'])->assertUnprocessable()->assertJsonPath('errors.action.0', 'no_contractor');
});

it('can undo and redo its migration, with the steps it converts', function () {
    $migration = require __DIR__.'/../../database/migrations/2026_12_25_000004_create_bpr_accounts_table.php';
    $handovers = fn (): int => TypeStep::query()->where('action', 'handover')->count();
    $before = $handovers();
    $migration->down();
    expect(Schema::hasTable('bpr_accounts'))->toBeFalse()->and($handovers())->toBe(0);
    $migration->up();
    expect(Schema::hasTable('bpr_accounts'))->toBeTrue()->and($handovers())->toBe($before)->and($before)->toBe(2);
});
