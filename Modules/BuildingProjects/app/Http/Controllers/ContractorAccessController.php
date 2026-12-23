<?php

namespace Modules\BuildingProjects\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Modules\BuildingProjects\Http\Middleware\RequireContractor;
use Modules\BuildingProjects\Http\Requests\PasswordRequest;
use Modules\BuildingProjects\Jobs\SendPasswordLink;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Services\Accounts;
use Modules\BuildingProjects\Services\Attempts;
use Modules\BuildingProjects\Services\Customers;

/** Signing in to the contractors' portal: the only routes of it open to anyone. */
final class ContractorAccessController extends Controller
{
    public function __construct(private readonly Accounts $accounts, private readonly Attempts $attempts, private readonly Customers $companies) {}

    public function signIn(Request $request, string $company): JsonResponse
    {
        $id = $this->company($company);
        [$email, $password] = [$this->text($request, 'email'), $this->text($request, 'password')];
        if ($this->attempts->tooMany('sign-in', $id, $request->ip(), $email)) {
            return $this->tooMany();
        }
        $account = $this->accounts->check($id, $email, $password);
        if ($account === null) {
            return response()->json(['message' => 'bad_sign_in'], 409);
        }
        $this->attempts->succeeded('sign-in', $id, $request->ip(), $email);

        return $this->open($request, $account);
    }

    public function signOut(Request $request): JsonResponse
    {
        Auth::guard(Accounts::GUARD)->logout();
        // A customer signed in to their own portal with this browser stays signed in.
        $request->session()->forget(RequireContractor::SESSION_KEY);
        $request->session()->regenerate(true);

        return response()->json(null, 204);
    }

    /** Always the same answer, in the same time: the email leaves afterwards. */
    public function forgot(Request $request, string $company): JsonResponse
    {
        $id = $this->company($company);
        $email = $this->text($request, 'email');
        if ($this->attempts->tooMany('forgot', $id, $request->ip(), $email)) {
            return $this->tooMany();
        }
        SendPasswordLink::dispatchAfterResponse($id, $email);

        return response()->json(null, 204);
    }

    /** Whose password the link will set. */
    public function link(Request $request, string $company): JsonResponse
    {
        $id = $this->company($company);
        if ($this->attempts->tooMany('link', $id, $request->ip())) {
            return $this->tooMany();
        }
        $account = $this->accounts->holder($id, $this->text($request, 'token'));

        return $account === null ? $this->deadLink() : response()->json(['email' => $account->email, 'name' => $account->contact?->name]);
    }

    public function password(PasswordRequest $request, string $company): JsonResponse
    {
        $id = $this->company($company);
        if ($this->attempts->tooMany('link', $id, $request->ip())) {
            return $this->tooMany();
        }
        $account = $this->accounts->choosePassword($id, $request->validated('token'), $request->validated('password'));

        return $account === null ? $this->deadLink() : $this->open($request, $account);
    }

    private function open(Request $request, Account $account): JsonResponse
    {
        $account->forceFill(['last_seen_at' => now()])->save();
        // Also gives the session a new id.
        Auth::guard(Accounts::GUARD)->login($account);
        $request->session()->put(RequireContractor::SESSION_KEY, $this->accounts->sessionKey($account));

        return response()->json(null, 204);
    }

    private function company(string $slug): int
    {
        return $this->companies->bySlug($slug)['id'] ?? abort(404);
    }

    private function text(Request $request, string $field): string
    {
        $value = $request->input($field);

        return is_string($value) && strlen($value) <= 1000 ? $value : '';
    }

    private function tooMany(): JsonResponse
    {
        return response()->json(['message' => 'too_many'], 429);
    }

    private function deadLink(): JsonResponse
    {
        return response()->json(['message' => 'dead_link'], 409);
    }
}
