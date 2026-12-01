<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use InvoiceShelf\Modules\Contracts\Host\ModuleAuthorization;
use Symfony\Component\HttpFoundation\Response;

/**
 * Refuse (403) un membre qui n'a pas la permission du module dans la société active.
 */
final class ExigePermission
{
    public function __construct(private readonly ModuleAuthorization $autorisation) {}

    public function handle(Request $request, Closure $next, string $permission): Response
    {
        $utilisateur = $request->user();
        $societe = (int) $request->header('company');

        if ($utilisateur === null || $societe === 0
            || ! $this->autorisation->allows((int) $utilisateur->getAuthIdentifier(), $societe, $permission)) {
            return response()->json(['message' => 'Action non autorisée.'], 403);
        }

        return $next($request);
    }
}
