<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use InvoiceShelf\Modules\Contracts\Host\ModuleAuthorization;
use Symfony\Component\HttpFoundation\Response;

/**
 * Refuses (403) a member without the module's ability in the active company.
 */
final class RequireAbility
{
    public function __construct(private readonly ModuleAuthorization $authorization) {}

    public function handle(Request $request, Closure $next, string $ability): Response
    {
        $user = $request->user();
        $company = (int) $request->header('company');

        if ($user === null || $company === 0
            || ! $this->authorization->allows((int) $user->getAuthIdentifier(), $company, $ability)) {
            return response()->json(['message' => 'forbidden'], 403);
        }

        return $next($request);
    }
}
