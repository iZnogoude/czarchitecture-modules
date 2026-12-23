<?php

declare(strict_types=1);

namespace Modules\Session\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Symfony\Component\HttpFoundation\Response;

/**
 * Une seule connexion quand le portail d'authentification placé devant le back-office
 * est aussi son fournisseur d'identité (OIDC_ISSUER sur le même hôte) : la page de
 * connexion du cœur passe la main au portail, où la personne est déjà connectée.
 *
 * La page du cœur reste le secours : elle s'affiche si la liaison vient d'échouer.
 * Sur un autre hôte, ou sans OIDC, rien ne change.
 */
final class ConnexionUnique
{
    /** Ajouté à /login par le script du module après une déconnexion. */
    public const DECONNEXION = 'deconnexion';

    /** Écrans du back-office : sans session, le cœur renverrait à /login en oubliant l'adresse. */
    private const ECRANS = 'admin.dashboard';

    /** Clé de session du cœur : raison de l'échec de la connexion qui vient de revenir. */
    private const ERREUR = 'sso_login_error';

    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->isMethod('GET') || ! $request->routeIs('login', self::ECRANS) || ! $this->portailDevant($request)) {
            return $next($request);
        }

        if (Auth::guard('web')->check()) {
            return $next($request);
        }

        // Fermer aussi la session du portail, sinon il reconnecterait aussitôt.
        if ($request->routeIs('login') && $request->has(self::DECONNEXION)) {
            return $this->sansCache(redirect()->away(
                $this->emetteur().'/logout?'.http_build_query(['rd' => $request->root().'/'])
            ));
        }

        if ($request->routeIs('login') && $request->session()->has(self::ERREUR)) {
            return $next($request);
        }

        // « next » est contrôlé par le cœur (même origine seulement).
        $suite = $request->routeIs('login') ? $request->query('next') : $request->getRequestUri();

        return $this->sansCache(redirect()->route('sso.redirect', is_string($suite) ? ['next' => $suite] : []));
    }

    private function portailDevant(Request $request): bool
    {
        return filled(config('services.oidc.client_id'))
            && filled(config('services.oidc.client_secret'))
            && Route::has('sso.redirect')
            && parse_url($this->emetteur(), PHP_URL_HOST) === $request->getHost();
    }

    private function emetteur(): string
    {
        return rtrim(trim((string) config('services.oidc.issuer')), '/');
    }

    private function sansCache(Response $reponse): Response
    {
        $reponse->headers->set('Cache-Control', 'no-store');

        return $reponse;
    }
}
