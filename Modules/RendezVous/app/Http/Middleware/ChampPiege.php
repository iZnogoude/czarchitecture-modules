<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

/**
 * Champ piège `site_web`, invisible pour un humain : rempli, la réservation est
 * simulée (201) et rien n'est enregistré. Passe avant la validation.
 */
final class ChampPiege
{
    public function handle(Request $request, Closure $next): Response
    {
        if (trim((string) $request->input('site_web', '')) === '') {
            return $next($request);
        }

        return new JsonResponse([
            'id' => 'r_'.Str::lower((string) Str::ulid()),
            'debut' => null,
            'fin' => null,
            'type' => is_string($request->input('type')) ? $request->input('type') : null,
        ], 201);
    }
}
