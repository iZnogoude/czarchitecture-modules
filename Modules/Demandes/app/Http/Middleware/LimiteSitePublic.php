<?php

declare(strict_types=1);

namespace Modules\Demandes\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Modules\Demandes\Http\ReponseErreur;
use Symfony\Component\HttpFoundation\Response;

/**
 * Limitation de débit des demandes du site, par adresse IP (par minute et par heure),
 * avec la réponse du contrat.
 */
final class LimiteSitePublic
{
    public function handle(Request $request, Closure $next): Response
    {
        $ip = (string) $request->ip();
        $limites = config('demandes.limites');

        $fenetres = [
            ['demandes:envoi:minute:'.$ip, $limites['envoi_par_minute'], 60],
            ['demandes:envoi:heure:'.$ip, $limites['envoi_par_heure'], 3600],
        ];

        foreach ($fenetres as [$cle, $maximum]) {
            if (RateLimiter::tooManyAttempts($cle, $maximum)) {
                return ReponseErreur::json(429, 'too_many_requests', 'Trop de demandes. Réessayez dans quelques minutes.')
                    ->header('Retry-After', (string) RateLimiter::availableIn($cle));
            }
        }

        foreach ($fenetres as [$cle, , $duree]) {
            RateLimiter::hit($cle, $duree);
        }

        return $next($request);
    }
}
