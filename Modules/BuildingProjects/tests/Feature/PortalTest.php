<?php

/*
 * The customer answers in the portal: what they see, what they can do, who is told.
 */

use App\Domains\Contacts\Models\Customer;
use App\Providers\AppServiceProvider;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Testing\Fakes\MailFake;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Laravel\Sanctum\Sanctum;
use Lavary\Menu\Facade as Menu;
use Modules\BuildingProjects\Jobs\TellOffice;
use Modules\BuildingProjects\Mail\NoticeMail;
use Modules\BuildingProjects\Providers\BuildingProjectsServiceProvider;
use Tests\TestCase;

use function Pest\Laravel\get;
use function Pest\Laravel\getJson;
use function Pest\Laravel\post;
use function Pest\Laravel\postJson;
use function Pest\Laravel\putJson;
use function Pest\Laravel\travel;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

const OFFICE = '/api/v1/building-projects';

function bpp_file(string $text = 'one'): UploadedFile
{
    $path = tempnam(sys_get_temp_dir(), 'bpp');
    file_put_contents($path, "%PDF-1.4\n%{$text}\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n");

    return new UploadedFile($path, "{$text}.pdf", 'application/pdf', null, true);
}

function bpp_office(): void
{
    cz_agir_en_tant_que(test()->owner, test()->company);
}

function bpp_customer(?Customer $customer = null): void
{
    Sanctum::actingAs($customer ?? test()->customer, ['*'], 'customer');
}

function bpp_url(string $path = ''): string
{
    return '/api/v1/'.test()->slug."/customer/building-projects/documents{$path}";
}

function bpp_project(int $customer): int
{
    return postJson(OFFICE.'/projects', ['name' => 'House', 'customer_id' => $customer, 'phase' => 'works'])->json('project.id');
}

/** A specification deposited by the office: the customer's turn comes at once. */
function bpp_document(?int $project = null, int $type = 2): int
{
    $t = test();
    $contractor = $type === 0 ? ['contractor_id' => $t->contractor] : [];

    return post(OFFICE.'/documents', ['project_id' => $project ?? $t->project, 'type_id' => $t->types[$type]['id'], 'name' => 'Paper 7', 'amount' => '1234.56', 'file' => bpp_file(), ...$contractor], ['Accept' => 'application/json'])
        ->assertCreated()->json('document.id');
}

function bpp_doc(int $id): array
{
    return getJson(OFFICE."/documents/{$id}")->assertOk()->json('document');
}

function bpp_answer(int $id, string $verb = 'accept', array $fields = [])
{
    $pending = getJson(bpp_url("/{$id}"))->json('document.pending');

    return postJson(bpp_url("/{$id}/{$verb}"), ['step' => $pending['step'] ?? 1, 'version' => $pending['version'] ?? 1, ...$fields]);
}

/** Runs the only email to the office that was put off until after the reply. */
function bpp_tell_office(): void
{
    Bus::assertDispatchedAfterResponseTimes(TellOffice::class, 1);
    app()->call([Bus::dispatchedAfterResponse(TellOffice::class)->first(), 'handle']);
}

beforeEach(function () {
    Storage::fake('local');
    $this->mailManager = app('mail.manager');
    Mail::fake();
    ['proprietaire' => $this->owner, 'societe' => $this->company] = cz_installation('BuildingProjects');
    config(['app.url' => 'https://office.test', 'invoiceshelf.customer_portal.url' => null]);
    bpp_office();
    $this->slug = DB::table('companies')->where('id', $this->company)->value('slug');
    $this->customer = Customer::factory()->create(['company_id' => $this->company, 'name' => 'Mrs Sample', 'email' => 'sample@example.test', 'enable_portal' => true]);
    $this->project = bpp_project($this->customer->id);
    $this->types = getJson(OFFICE.'/document-types')->json('types');
    $options = getJson(OFFICE.'/options')->json();
    $this->contractor = postJson(OFFICE.'/contractors', ['name' => 'Test Masonry', 'type_id' => $options['types'][0]['id'], 'trade_id' => $options['trades'][0]['id'], 'contacts' => []])->json('contractor.id');
    postJson(OFFICE."/projects/{$this->project}/lots", ['contractor_id' => $this->contractor, 'label' => 'Walls'])->assertCreated();
});

it('tells the customer once, when their turn comes, without the amount or the file', function () {
    $id = bpp_document(type: 0);
    Mail::assertNothingSent();

    postJson(OFFICE."/documents/{$id}/steps/".bpp_doc($id)['steps'][1]['id'].'/accept', ['comment' => 'Internal remark'])->assertOk()
        ->assertJsonPath('document.customer_turn.access', 'open')->assertJsonPath('document.customer_turn.failed', false)
        ->assertJsonPath('document.step.untold', false)->assertJsonPath('document.events.0.kind', 'notified');

    postJson(OFFICE."/documents/{$id}/steps", ['label' => 'Later', 'actor' => 'office', 'action' => 'task', 'reason' => 'X'])->assertOk();
    Mail::assertSentCount(1);
    Mail::assertSent(NoticeMail::class, function (NoticeMail $mail) use ($id) {
        expect($mail->attachments)->toBe([]);
        $mail->assertSeeInHtml("https://office.test/{$this->slug}/customer/documents/{$id}")->assertSeeInText('Paper 7')
            ->assertDontSeeInHtml('234')->assertDontSeeInHtml('Internal remark')->assertDontSeeInHtml('forgot-password');

        return $mail->hasTo('sample@example.test') && $mail->hasSubject('A document awaits your answer: Paper 7');
    });
});

it('writes in the language of the company, to the portal of its own, with a first password if none', function () {
    config(['invoiceshelf.customer_portal.url' => 'https://portal.test/', 'buildingprojects.mail_color' => 'red;x']);
    app(SettingsStore::class)->putCompany($this->company, 'language', 'fr');
    app(SettingsStore::class)->putCompany($this->company, 'notification_email', 'office@example.test');
    DB::table('customers')->where('id', $this->customer->id)->update(['password' => null]);
    $id = bpp_document();

    Mail::assertSent(NoticeMail::class, function (NoticeMail $mail) use ($id) {
        $mail->assertSeeInHtml("https://portal.test/{$this->slug}/customer/documents/{$id}")->assertSeeInHtml("https://portal.test/{$this->slug}/customer/forgot-password")
            ->assertSeeInHtml('attend votre réponse')->assertDontSeeInHtml('red;x');

        return $mail->hasReplyTo('office@example.test');
    });
});

it('shows a customer only what reached them, and nothing of the office', function () {
    $quote = bpp_document(type: 0);
    $plan = bpp_document(type: 3);
    $spec = bpp_document();
    $other = Customer::factory()->create(['company_id' => $this->company, 'enable_portal' => true]);
    $foreign = bpp_document(bpp_project($other->id));

    bpp_customer();
    getJson(bpp_url())->assertOk()->assertJsonCount(1, 'documents')->assertJsonPath('documents.0.id', $spec)->assertJsonPath('documents.0.pending.version', 1);
    foreach ([$quote, $plan, $foreign] as $hidden) {
        getJson(bpp_url("/{$hidden}"))->assertNotFound();
        getJson(bpp_url("/{$hidden}/versions/1/file"))->assertNotFound();
        postJson(bpp_url("/{$hidden}/accept"), ['step' => 1, 'version' => 1])->assertNotFound();
        postJson(bpp_url("/{$hidden}/refuse"), ['step' => 1, 'version' => 1, 'comment' => 'X'])->assertNotFound();
    }
    getJson("/api/v1/nowhere/customer/building-projects/documents/{$spec}")->assertNotFound();

    bpp_office();
    postJson(OFFICE."/documents/{$quote}/steps/".bpp_doc($quote)['steps'][1]['id'].'/accept', ['comment' => 'Internal remark'])->assertOk();
    bpp_customer();
    $seen = getJson(bpp_url("/{$quote}"))->assertOk()->assertJsonPath('document.contractor', 'Test Masonry')->assertJsonPath('document.versions.0.shown', 'pdf');
    expect($seen->getContent())->not->toContain('Internal remark')->not->toContain($this->owner->name)->not->toContain('building-projects/');
    expect(get(bpp_url("/{$quote}/versions/1/file"))->assertOk()->streamedContent())->toContain('%one');
});

it('records an acceptance under the name of the customer and tells the office', function () {
    app(SettingsStore::class)->putCompany($this->company, 'notification_email', 'office@example.test');
    Bus::fake([TellOffice::class]);
    $id = bpp_document(type: 0);
    postJson(OFFICE."/documents/{$id}/steps/".bpp_doc($id)['steps'][1]['id'].'/accept')->assertOk();

    bpp_customer();
    bpp_answer($id, 'accept', ['version' => 2])->assertConflict()->assertJsonPath('message', 'changed');
    $step = getJson(bpp_url("/{$id}"))->json('document.pending.step');
    bpp_answer($id, 'accept', ['comment' => '<b>Fine</b>'])->assertOk()->assertJsonPath('document.pending', null)
        ->assertJsonPath('document.answer.state', 'done')->assertJsonPath('document.answer.own', true)->assertJsonPath('document.answer.comment', '<b>Fine</b>');
    postJson(bpp_url("/{$id}/accept"), ['step' => $step, 'version' => 1])->assertConflict()->assertJsonPath('message', 'not_current');
    postJson(bpp_url("/{$id}/refuse"), ['step' => $step, 'version' => 1, 'comment' => 'X'])->assertConflict();
    getJson(bpp_url())->assertJsonPath('documents.0.pending', null)->assertJsonPath('documents.0.answer.version', 1);

    bpp_tell_office();
    Mail::assertSentCount(2);
    Mail::assertSent(NoticeMail::class, fn (NoticeMail $m) => $m->hasTo('office@example.test') && $m->hasSubject('Accepted by Mrs Sample: Paper 7')
        && $m->assertSeeInHtml("https://office.test/admin/modules/building-projects/documents/{$id}")->assertDontSeeInHtml('<b>Fine</b>', false) !== null);

    bpp_office();
    $doc = bpp_doc($id);
    expect($doc['steps'][2])->toMatchArray(['state' => 'done', 'decided_by' => 'Mrs Sample', 'channel' => 'portal', 'version' => 1])
        ->and($doc['step']['actor'])->toBe('office')->and($doc['customer_turn'])->toBeNull()->and($doc['events'][0]['user_name'])->toBe('Mrs Sample');
    expect(DB::table('bpr_document_steps')->where('id', $step)->value('customer_id'))->toBe($this->customer->id);
});

it('asks why a document is refused, then shows the new version only once handed over', function () {
    Bus::fake([TellOffice::class]);
    $id = bpp_document(type: 0);
    $review = fn () => postJson(OFFICE."/documents/{$id}/steps/".collect(bpp_doc($id)['steps'])->firstWhere('state', 'current')['id'].'/accept')->assertOk();
    $review();

    bpp_customer();
    bpp_answer($id, 'refuse')->assertJsonPath('errors.comment.0', 'required');
    bpp_answer($id, 'refuse', ['comment' => 'Too many sockets'])->assertOk()->assertJsonPath('document.answer.state', 'refused');

    bpp_office();
    postJson(OFFICE."/documents/{$id}/restart", ['message' => 'Again'])->assertOk();
    post(OFFICE."/documents/{$id}/versions", ['after' => 1, 'amount' => '900', 'file' => bpp_file('two')], ['Accept' => 'application/json'])->assertOk();
    bpp_customer();
    getJson(bpp_url("/{$id}"))->assertJsonPath('document.pending', null)->assertJsonCount(1, 'document.versions')->assertJsonPath('document.amount', 123456);
    getJson(bpp_url("/{$id}/versions/2/file"))->assertNotFound();

    bpp_office();
    $review();
    bpp_customer();
    getJson(bpp_url("/{$id}"))->assertJsonPath('document.pending.version', 2)->assertJsonCount(2, 'document.versions')->assertJsonPath('document.amount', 90000)->assertJsonCount(1, 'document.answers');
    get(bpp_url("/{$id}/versions/2/file"))->assertOk();
    get(bpp_url("/{$id}/versions/1/file"))->assertOk();
    // Two turns of the customer, one refusal told to the only member in charge.
    bpp_tell_office();
    expect(Mail::sent(NoticeMail::class, fn ($m) => $m->hasTo('sample@example.test')))->toHaveCount(2)
        ->and(Mail::sent(NoticeMail::class, fn ($m) => $m->hasTo($this->owner->email)))->toHaveCount(1)
        ->and(Mail::sent(NoticeMail::class, fn ($m) => $m->hasTo('noreply@invoiceshelf.com')))->toHaveCount(0);
});

it('shows a customer without access to the office, who opens the portal', function () {
    DB::table('customers')->where('id', $this->customer->id)->update(['enable_portal' => false]);
    $id = bpp_document();
    Mail::assertNothingSent();
    expect(bpp_doc($id)['customer_turn'])->toMatchArray(['access' => 'closed', 'notified_at' => null]);
    getJson(OFFICE.'/documents')->assertJsonPath('counts', ['mine' => 1, 'others' => 0, 'closed' => 0])->assertJsonPath('documents.0.step.untold', true);
    postJson(OFFICE."/documents/{$id}/notify")->assertConflict()->assertJsonPath('message', 'customer_closed');

    postJson(OFFICE."/documents/{$id}/portal")->assertOk()->assertJsonPath('document.customer_turn.access', 'open');
    Mail::assertSentCount(1);
    getJson(OFFICE.'/documents')->assertJsonPath('counts', ['mine' => 0, 'others' => 1, 'closed' => 0]);
    expect((bool) DB::table('customers')->where('id', $this->customer->id)->value('enable_portal'))->toBeTrue();
});

it('opens the portal only for members who may edit customers, and to an address', function () {
    DB::table('customers')->where('id', $this->customer->id)->update(['enable_portal' => false]);
    $id = bpp_document();
    $member = cz_membre_sans_permission($this->company);
    Bouncer::scope()->to($this->company);
    Bouncer::allow($member)->to('building-projects:manage-projects');
    Bouncer::refresh();
    cz_agir_en_tant_que($member, $this->company);
    postJson(OFFICE."/documents/{$id}/portal")->assertConflict()->assertJsonPath('message', 'cannot_open_portal');

    bpp_office();
    DB::table('customers')->where('id', $this->customer->id)->update(['email' => null]);
    expect(bpp_doc($id)['customer_turn']['access'])->toBe('no_email');
    postJson(OFFICE."/documents/{$id}/portal")->assertConflict()->assertJsonPath('message', 'customer_no_email');
    expect((bool) DB::table('customers')->where('id', $this->customer->id)->value('enable_portal'))->toBeFalse();
});

it('keeps the circuit when an email fails, and sends it again on demand', function () {
    Mail::shouldReceive('to')->once()->andThrow(new RuntimeException('server down'));
    $id = bpp_document();
    expect(bpp_doc($id))->toMatchArray(['state' => 'running'])->and(bpp_doc($id)['customer_turn'])->toMatchArray(['notified_at' => null, 'failed' => true])
        ->and(bpp_doc($id)['events'][0]['kind'])->toBe('notice_failed');

    Mail::swap(new MailFake($this->mailManager));
    postJson(OFFICE."/documents/{$id}/notify")->assertOk()->assertJsonPath('document.customer_turn.failed', false);
    postJson(OFFICE."/documents/{$id}/notify")->assertConflict()->assertJsonPath('message', 'just_notified');
    travel(2)->minutes();
    postJson(OFFICE."/documents/{$id}/notify")->assertOk();
    Mail::assertSentCount(2);
});

it('tells the customer again when their turn comes back', function () {
    $id = bpp_document();
    $step = bpp_doc($id)['steps'][1]['id'];
    postJson(OFFICE."/documents/{$id}/steps", ['label' => 'Check', 'actor' => 'office', 'action' => 'task', 'before' => $step, 'reason' => 'X'])->assertOk();
    bpp_customer();
    getJson(bpp_url("/{$id}"))->assertNotFound();
    postJson(bpp_url("/{$id}/accept"), ['step' => $step, 'version' => 1])->assertNotFound();

    bpp_office();
    postJson(OFFICE."/documents/{$id}/steps/".bpp_doc($id)['steps'][1]['id'].'/accept')->assertOk()->assertJsonPath('document.step.untold', false);
    Mail::assertSentCount(2);
});

it('hides a pending document of an archived project, and keeps the answers', function () {
    $answered = bpp_document();
    $waiting = bpp_document();
    bpp_customer();
    bpp_answer($answered)->assertOk();
    bpp_office();
    postJson(OFFICE."/projects/{$this->project}/archive")->assertNoContent();
    postJson(OFFICE."/documents/{$waiting}/notify")->assertConflict()->assertJsonPath('message', 'project_archived');

    bpp_customer();
    getJson(bpp_url())->assertJsonCount(1, 'documents')->assertJsonPath('documents.0.id', $answered);
    getJson(bpp_url("/{$waiting}"))->assertNotFound();
});

it('never shows a new customer of the project what the previous one answered', function () {
    $answered = bpp_document();
    $waiting = bpp_document();
    bpp_customer();
    bpp_answer($answered)->assertOk();
    bpp_office();
    $new = Customer::factory()->create(['company_id' => $this->company, 'email' => 'new@example.test', 'enable_portal' => true]);
    putJson(OFFICE."/projects/{$this->project}", ['name' => 'House', 'customer_id' => $new->id, 'phase' => 'works'])->assertOk();
    expect(bpp_doc($waiting)['step']['untold'])->toBeTrue();

    bpp_customer($new);
    getJson(bpp_url())->assertJsonCount(1, 'documents')->assertJsonPath('documents.0.id', $waiting);
    getJson(bpp_url("/{$answered}/versions/1/file"))->assertNotFound();
    bpp_customer();
    getJson(bpp_url())->assertJsonCount(0, 'documents');
});

it('refuses visitors, members and customers whose access was removed', function () {
    $id = bpp_document();
    $routes = collect(app('router')->getRoutes()->getRoutes())->filter(fn ($r) => str_contains($r->uri(), 'customer/building-projects/documents'));
    expect($routes)->toHaveCount(5);
    $call = fn ($r) => $this->json($r->methods()[0], '/'.str_replace(['{company}', '{id}', '{version}'], [$this->slug, $id, '1'], $r->uri()));

    $routes->each(fn ($r) => $call($r)->assertUnauthorized()); // signed in as a member
    $this->app['auth']->forgetGuards();
    $routes->each(fn ($r) => $call($r)->assertUnauthorized());
});

/** The host has no registration for portal pages: this fails when what we rely on moves. */
it('finds the menu and the routes of the portal it hooks into', function () {
    app()->getProvider(AppServiceProvider::class)->addMenus();
    app()->register(new BuildingProjectsServiceProvider(app()), true);
    $titles = array_values(array_map(fn ($i) => $i->title, Menu::get('customer_portal_menu')->all()->toArray()));
    expect(array_slice($titles, -2))->toBe(['building_projects.documents', 'navigation.settings']);

    expect(file_get_contents(base_path('resources/scripts/features/customer-portal/routes.ts')))
        ->toContain("name: 'customer-portal.dashboard'")->toContain("name: 'customer-portal.login'")->toContain('isCustomerPortal: true');
});
