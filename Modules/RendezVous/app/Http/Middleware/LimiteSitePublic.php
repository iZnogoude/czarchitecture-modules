<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Modules\RendezVous\Http\ReponseErreur;
use Symfony\Component\HttpFoundation\Response;

/**
 * Limitation de débit des routes publiques, par adresse IP, avec la réponse du contrat.
 *
 * `lecture` : la recherche de créneaux. `envoi` : les réservations (par minute et par heure).
 */
final class LimiteSitePublic
{
    public function handle(Request $request, Closure $next, string $usage): Response
    {
        $ip = (string) $request->ip();
        $limites = config('rendezvous.limites');

        $fenetres = $usage === 'lecture'
            ? [['rendez-vous:lecture:minute:'.$ip, $limites['lecture_par_minute'], 60]]
            : [
                ['rendez-vous:envoi:minute:'.$ip, $limites['envoi_par_minute'], 60],
                ['rendez-vous:envoi:heure:'.$ip, $limites['envoi_par_heure'], 3600],
            ];

        foreach ($fenetres as [$cle, $maximum, $duree]) {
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
