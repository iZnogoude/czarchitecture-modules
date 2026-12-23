<?php

namespace Modules\BuildingProjects\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Services\Accounts;
use Modules\BuildingProjects\Services\Customers;
use Modules\BuildingProjects\Support\ContractorUser;
use Symfony\Component\HttpFoundation\Response;

/**
 * Lets through a contractor's contact signed in to this company's portal, and hands their
 * identity to the controllers. Everything is read again at each request, so that cutting
 * an access or archiving a contractor takes effect at once.
 */
final class RequireContractor
{
    public const SESSION_KEY = 'building-projects.contractor';

    public function __construct(private readonly Accounts $accounts, private readonly Customers $companies) {}

    public function handle(Request $request, Closure $next): Response
    {
        $user = $this->user((string) $request->route('company'), $request);
        if ($user === null) {
            return response()->json(['message' => 'signed_out'], 401);
        }
        $request->attributes->set(ContractorUser::class, $user);

        return $next($request);
    }

    private function user(string $slug, Request $request): ?ContractorUser
    {
        $account = Auth::guard(Accounts::GUARD)->user();
        $company = $this->companies->bySlug($slug);
        if (! $account instanceof Account || $company === null || $account->company_id !== $company['id'] || $account->password === null
            || ! hash_equals($this->accounts->sessionKey($account), (string) $request->session()->get(self::SESSION_KEY))) {
            return null;
        }
        $contact = $account->contact;
        $contractor = $contact?->contractor;

        return $contact === null || $contractor === null || $contractor->archived_at !== null || $contractor->company_id !== $company['id'] ? null
            : new ContractorUser($company['id'], $company['name'], $contractor->id, $contractor->name, $account->id, $contact->name);
    }
}
