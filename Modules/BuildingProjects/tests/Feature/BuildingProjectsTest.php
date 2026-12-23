<?php

/*
 * HTTP API of the module, in the real host: rights, isolation between companies,
 * validation, and the rules on archiving.
 */

use App\Domains\Contacts\Models\Customer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Modules\BuildingProjects\Rules\RegistrationNumber;
use Tests\TestCase;

use function Pest\Laravel\deleteJson;
use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\putJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

const BPR = '/api/v1/building-projects';

function bpr_contractor(array $fields = []): array
{
    $options = getJson(BPR.'/options')->json();

    return [
        'name' => 'Test Masonry', 'type_id' => $options['types'][0]['id'], 'trade_id' => $options['trades'][0]['id'],
        'contacts' => [['name' => 'Camille Test', 'role' => 'Manager', 'email' => 'camille@example.test', 'phone' => '05 36 49 00 01']],
        ...$fields,
    ];
}

function bpr_new_contractor(array $fields = []): int
{
    return postJson(BPR.'/contractors', bpr_contractor($fields))->assertCreated()->json('contractor.id');
}

function bpr_new_project(int $customer, array $fields = []): int
{
    return postJson(BPR.'/projects', ['name' => 'House extension', 'customer_id' => $customer, 'phase' => 'works', ...$fields])
        ->assertCreated()->json('project.id');
}

beforeEach(function () {
    travelTo(new DateTimeImmutable('2026-12-23T10:00:00+01:00'));
    ['proprietaire' => $this->owner, 'societe' => $this->company] = cz_installation('BuildingProjects');
    cz_agir_en_tant_que($this->owner, $this->company);
    $this->customer = Customer::factory()->create(['company_id' => $this->company, 'name' => 'Mrs Sample']);
});

it('starts with usual lists and lets the company edit them', function () {
    $types = getJson(BPR.'/options')->assertOk()->assertJsonPath('registration', 'free')->json('types');
    expect(array_column($types, 'label'))->toContain('Contractor');
    getJson(BPR.'/options')->assertJsonCount(count($types), 'types'); // not seeded twice

    $id = postJson(BPR.'/options', ['kind' => 'trade', 'label' => 'Tiling'])->assertCreated()->json('option.id');
    postJson(BPR.'/options', ['kind' => 'trade', 'label' => 'Tiling'])->assertJsonPath('errors.label.0', 'duplicate');
    postJson(BPR.'/options', ['kind' => 'other', 'label' => 'X'])->assertJsonPath('errors.kind.0', 'invalid');
    putJson(BPR."/options/{$id}", ['label' => 'Tiler'])->assertOk()->assertJsonPath('option.label', 'Tiler');
    putJson(BPR."/options/{$id}", ['label' => 'Tiler'])->assertOk(); // itself is no duplicate
    deleteJson(BPR."/options/{$id}")->assertNoContent();
});

it('refuses to delete a list entry in use', function () {
    $contractor = bpr_contractor();
    postJson(BPR.'/contractors', $contractor)->assertCreated();

    deleteJson(BPR."/options/{$contractor['trade_id']}")->assertConflict()->assertJsonPath('message', 'option_in_use');
});

it('creates, shows and lists a contractor', function () {
    $id = bpr_new_contractor(['note' => 'Private', 'insurance_until' => '2027-12-31']);

    getJson(BPR."/contractors/{$id}")->assertOk()
        ->assertJsonPath('contractor.name', 'Test Masonry')
        ->assertJsonPath('contractor.note', 'Private')
        ->assertJsonPath('contractor.contacts.0.email', 'camille@example.test')
        ->assertJsonPath('contractor.insurance_status', 'valid')
        ->assertJsonPath('contractor.lots', []);
    getJson(BPR.'/contractors')->assertJsonCount(1, 'contractors')->assertJsonPath('contractors.0.projects_count', 0);
});

it('keeps contact ids, adds new ones and removes the missing ones', function () {
    $id = bpr_new_contractor(['contacts' => [['name' => 'First'], ['name' => 'Second']]]);
    [$first, $second] = array_column(getJson(BPR."/contractors/{$id}")->json('contractor.contacts'), 'id');

    $contacts = putJson(BPR."/contractors/{$id}", bpr_contractor(['contacts' => [['id' => $second, 'name' => 'Second!'], ['name' => 'Third']]]))
        ->assertOk()->json('contractor.contacts');

    expect(array_column($contacts, 'name'))->toBe(['Second!', 'Third'])->and($contacts[0]['id'])->toBe($second);
    expect(DB::table('bpr_contacts')->where('id', $first)->exists())->toBeFalse();
});

it('never touches the contact of another contractor', function () {
    $other = bpr_new_contractor();
    $contact = getJson(BPR."/contractors/{$other}")->json('contractor.contacts.0.id');

    bpr_new_contractor(['contacts' => [['id' => $contact, 'name' => 'Taken']]]);

    getJson(BPR."/contractors/{$other}")->assertJsonPath('contractor.contacts.0.name', 'Camille Test');
});

it('tells the state of the insurance', function (?string $until, string $status) {
    $id = bpr_new_contractor(['insurance_until' => $until]);

    getJson(BPR."/contractors/{$id}")->assertJsonPath('contractor.insurance_status', $status);
})->with([
    'none' => [null, 'missing'], 'yesterday' => ['2026-12-22', 'expired'], 'last day' => ['2026-12-23', 'expiring'],
    'in 30 days' => ['2027-01-22', 'expiring'], 'in 31 days' => ['2027-01-23', 'valid'],
]);

it('answers invalid input with codes', function (array $fields, string $field, string $code) {
    expect(postJson(BPR.'/contractors', bpr_contractor($fields))->assertUnprocessable()->json('errors')[$field][0])->toBe($code);
})->with([
    [['name' => ' '], 'name', 'required'],
    [['name' => str_repeat('a', 201)], 'name', 'too_long'],
    [['type_id' => 999999], 'type_id', 'invalid'],
    [['insurance_until' => '31/12/2027'], 'insurance_until', 'date'],
    [['contacts' => [['name' => 'A', 'email' => 'nope']]], 'contacts.0.email', 'email'],
    [['contacts' => [['email' => 'a@example.test']]], 'contacts.0.name', 'required'],
]);

it('refuses a trade given as a type', function () {
    $trade = getJson(BPR.'/options')->json('trades.0.id');

    postJson(BPR.'/contractors', bpr_contractor(['type_id' => $trade]))->assertJsonPath('errors.type_id.0', 'invalid');
});

it('checks the SIRET only when asked to', function () {
    bpr_new_contractor(['registration_number' => 'GB 12-34']);

    config(['buildingprojects.registration' => 'siret']);
    postJson(BPR.'/contractors', bpr_contractor(['registration_number' => '123']))->assertJsonPath('errors.registration_number.0', 'siret');
    postJson(BPR.'/contractors', bpr_contractor(['registration_number' => '']))->assertCreated();
    postJson(BPR.'/contractors', bpr_contractor(['registration_number' => '732 829 320 00074']))
        ->assertCreated()->assertJsonPath('contractor.registration_number', '73282932000074');

    expect(RegistrationNumber::isSiret('73282932000075'))->toBeFalse()
        ->and(RegistrationNumber::isSiret('00000000000000'))->toBeFalse()
        ->and(RegistrationNumber::isSiret('35600000000048'))->toBeTrue();
});

it('creates a project for a customer and links contractors to it', function () {
    $late = bpr_new_contractor(['name' => 'Late Roofing', 'insurance_until' => '2026-11-30']);
    $project = bpr_new_project($this->customer->id, ['starts_on' => '2027-01-11', 'address' => '12 Test street']);

    $lot = postJson(BPR."/projects/{$project}/lots", ['contractor_id' => $late, 'label' => 'Roof'])->assertCreated()
        ->assertJsonPath('project.customer', ['id' => $this->customer->id, 'name' => 'Mrs Sample', 'exists' => true])
        ->assertJsonPath('project.lots.0.contractor.insurance_status', 'expired')
        ->assertJsonPath('project.lots.0.contractor.contact.phone', '05 36 49 00 01')
        ->json('project.lots.0.id');
    postJson(BPR."/projects/{$project}/lots", ['contractor_id' => $late, 'label' => 'Gutters'])->assertCreated();

    getJson(BPR.'/projects')->assertJsonPath('projects.0.contractors', ['Late Roofing'])->assertJsonPath('projects.0.expired_insurances', 1);
    getJson(BPR.'/contractors')->assertJsonPath('contractors.0.projects_count', 1);
    getJson(BPR."/contractors/{$late}")->assertJsonPath('contractor.lots.0.project.customer_name', 'Mrs Sample');

    deleteJson(BPR."/projects/{$project}/lots/{$lot}")->assertOk()->assertJsonCount(1, 'project.lots');
    getJson(BPR."/contractors/{$late}")->assertOk();
});

it('lists the projects of one customer', function () {
    $other = Customer::factory()->create(['company_id' => $this->company]);
    $project = bpr_new_project($this->customer->id);
    bpr_new_project($other->id);

    getJson(BPR.'/projects?customer_id='.$this->customer->id)->assertJsonCount(1, 'projects')->assertJsonPath('projects.0.id', $project);
});

it('keeps the project readable and editable once its customer is deleted', function () {
    $project = bpr_new_project($this->customer->id);
    $this->customer->delete();

    getJson(BPR."/projects/{$project}")->assertJsonPath('project.customer.name', 'Mrs Sample')->assertJsonPath('project.customer.exists', false);
    putJson(BPR."/projects/{$project}", ['name' => 'Renamed', 'customer_id' => $this->customer->id, 'phase' => 'closed'])
        ->assertOk()->assertJsonPath('project.name', 'Renamed');
    postJson(BPR.'/projects', ['name' => 'New', 'customer_id' => $this->customer->id, 'phase' => 'works'])->assertJsonPath('errors.customer_id.0', 'invalid');
});

it('archives a contractor only when no open project needs it', function () {
    $contractor = bpr_new_contractor();
    $project = bpr_new_project($this->customer->id);
    postJson(BPR."/projects/{$project}/lots", ['contractor_id' => $contractor, 'label' => 'Walls'])->assertCreated();

    postJson(BPR."/contractors/{$contractor}/archive")->assertConflict()->assertJsonPath('message', 'contractor_on_open_project');

    putJson(BPR."/projects/{$project}", ['name' => 'House', 'customer_id' => $this->customer->id, 'phase' => 'closed'])->assertOk();
    postJson(BPR."/contractors/{$contractor}/archive")->assertNoContent();
    getJson(BPR.'/contractors')->assertJsonCount(0, 'contractors');
    getJson(BPR.'/contractors?archived=1')->assertJsonCount(1, 'contractors');
    getJson(BPR."/projects/{$project}")->assertJsonCount(1, 'project.lots'); // history is kept
    postJson(BPR."/projects/{$project}/lots", ['contractor_id' => $contractor, 'label' => 'More'])->assertJsonPath('errors.contractor_id.0', 'invalid');

    postJson(BPR."/contractors/{$contractor}/restore")->assertNoContent();
    getJson(BPR.'/contractors')->assertJsonCount(1, 'contractors');
});

it('archives and restores a project', function () {
    $project = bpr_new_project($this->customer->id);

    postJson(BPR."/projects/{$project}/archive")->assertNoContent();
    getJson(BPR.'/projects')->assertJsonCount(0, 'projects');
    getJson(BPR.'/projects?archived=1')->assertJsonPath('projects.0.archived', true);
    postJson(BPR."/projects/{$project}/restore")->assertNoContent();
    getJson(BPR.'/projects')->assertJsonCount(1, 'projects');
});

it('hides everything from another company', function () {
    $contractor = bpr_new_contractor();
    $project = bpr_new_project($this->customer->id);
    $lot = postJson(BPR."/projects/{$project}/lots", ['contractor_id' => $contractor, 'label' => 'Walls'])->json('project.lots.0.id');
    $option = getJson(BPR.'/options')->json('types.0.id');

    $other = postJson('/api/v1/companies', ['name' => 'Other firm', 'currency' => DB::table('currencies')->where('code', 'EUR')->value('id'), 'address' => ['country_id' => DB::table('countries')->value('id')]])
        ->assertSuccessful()->json('data.id');
    cz_agir_en_tant_que($this->owner, (int) $other);

    getJson(BPR.'/contractors')->assertJsonCount(0, 'contractors');
    getJson(BPR.'/projects')->assertJsonCount(0, 'projects');
    getJson(BPR.'/customers')->assertJsonCount(0, 'customers');
    getJson(BPR."/contractors/{$contractor}")->assertNotFound();
    getJson(BPR."/projects/{$project}")->assertNotFound();
    putJson(BPR."/contractors/{$contractor}", bpr_contractor())->assertNotFound();
    putJson(BPR."/options/{$option}", ['label' => 'Stolen'])->assertNotFound();
    deleteJson(BPR."/options/{$option}")->assertNotFound();
    postJson(BPR."/contractors/{$contractor}/archive")->assertNotFound();
    postJson(BPR."/projects/{$project}/archive")->assertNotFound();
    deleteJson(BPR."/projects/{$project}/lots/{$lot}")->assertNotFound();
    postJson(BPR.'/projects', ['name' => 'X', 'customer_id' => $this->customer->id, 'phase' => 'works'])->assertJsonPath('errors.customer_id.0', 'invalid');
    postJson(BPR.'/contractors', bpr_contractor(['type_id' => $option]))->assertJsonPath('errors.type_id.0', 'invalid');

    $mine = bpr_new_project(Customer::factory()->create(['company_id' => $other])->id);
    postJson(BPR."/projects/{$mine}/lots", ['contractor_id' => $contractor, 'label' => 'X'])->assertJsonPath('errors.contractor_id.0', 'invalid');
    deleteJson(BPR."/projects/{$mine}/lots/{$lot}")->assertNotFound();
});

it('refuses every route to a member without the ability, and to a visitor', function () {
    $routes = collect(app('router')->getRoutes()->getRoutes())->filter(fn ($r) => str_starts_with($r->uri(), ltrim(BPR, '/')));
    expect($routes)->toHaveCount(40);

    $call = fn ($r) => $this->json($r->methods()[0], '/'.str_replace(['{id}', '{contact}', '{lot}', '{step}', '{version}'], '1', $r->uri()));

    cz_agir_en_tant_que(cz_membre_sans_permission($this->company), $this->company);
    $routes->each(fn ($r) => $call($r)->assertForbidden());

    $this->app['auth']->forgetGuards();
    $routes->each(fn ($r) => $call($r)->assertUnauthorized());
});
