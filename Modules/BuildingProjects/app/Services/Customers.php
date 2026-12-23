<?php

namespace Modules\BuildingProjects\Services;

use DomainException;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use InvoiceShelf\Modules\Contracts\Host\CompanyDataReader;

/** What the module needs to know about the host's customers and their portal. */
final class Customers
{
    public function __construct(private readonly CompanyDataReader $host) {}

    /**
     * Whether the customer can answer in the portal: open, closed, no_email or deleted.
     *
     * @return array{access: string, email: string|null}
     */
    public function portal(int $company, int $customer): array
    {
        $found = $this->host->findCustomer($company, $customer);
        $email = $found['email'] ?? null;

        return ['email' => $email, 'access' => match (true) {
            $found === null => 'deleted',
            ! is_string($email) || filter_var($email, FILTER_VALIDATE_EMAIL) === false => 'no_email',
            empty($found['enable_portal']) => 'closed',
            default => 'open',
        }];
    }

    /** Lets the customer sign in to the portal. They choose their own password. */
    public function openPortal(int $company, int $customer, ?Authenticatable $member): void
    {
        $access = $this->portal($company, $customer)['access'];
        if ($access === 'open') {
            return;
        }
        $record = $this->record($customer);
        if ($access !== 'closed' || ! $record instanceof Model) {
            throw new DomainException("customer_{$access}");
        }
        if ($member === null || ! Gate::forUser($member)->allows('update', $record)) {
            throw new DomainException('cannot_open_portal');
        }
        $record->forceFill(['enable_portal' => true])->save();
    }

    public function hasPassword(int $customer): bool
    {
        return (string) $this->record($customer)?->getAuthPassword() !== '';
    }

    /** @return array{name: string, slug: string} */
    public function company(int $company): array
    {
        $found = DB::table('companies')->where('id', $company)->first(['name', 'slug']);

        return ['name' => (string) $found?->name, 'slug' => (string) $found?->slug];
    }

    /** @return array{id: int, name: string, slug: string}|null */
    public function bySlug(string $slug): ?array
    {
        $found = DB::table('companies')->where('slug', $slug)->first(['id', 'name', 'slug']);

        return $found === null ? null : ['id' => (int) $found->id, 'name' => (string) $found->name, 'slug' => (string) $found->slug];
    }

    public function portalUrl(int $company, string $page): string
    {
        $host = config('invoiceshelf.customer_portal.url') ?: config('app.url');

        return rtrim(trim((string) $host), '/').'/'.$this->company($company)['slug'].'/customer/'.$page;
    }

    private function record(int $customer): ?Authenticatable
    {
        return Auth::createUserProvider('customers')?->retrieveById($customer);
    }
}
