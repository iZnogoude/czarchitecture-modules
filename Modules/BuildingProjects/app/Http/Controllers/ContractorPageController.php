<?php

namespace Modules\BuildingProjects\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\Routing\Controller;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use InvoiceShelf\Modules\Registry;
use Modules\BuildingProjects\Services\Customers;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

/**
 * The contractors' portal: a page of its own, which loads neither the back office nor the
 * customer portal. It wears the theme and logo chosen for the customer portal.
 */
final class ContractorPageController extends Controller
{
    private const ASSETS = ['contractors.js' => 'text/javascript', 'contractors.css' => 'text/css'];

    /** Only what this page needs; the previews of the files are blobs. */
    private const POLICY = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; font-src 'self' data:; connect-src 'self'; frame-src blob:; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";

    public function __construct(private readonly Customers $companies, private readonly SettingsStore $settings) {}

    public function page(string $company): Response
    {
        $found = $this->companies->bySlug($company) ?? abort(404);
        $setting = fn (string $name): string => (string) $this->settings->getCompany($found['id'], $name, '');
        $logo = $setting('customer_portal_logo');

        return response()->view('buildingprojects::contractors', [
            'company' => $found,
            'language' => str_starts_with($setting('language'), 'fr') ? 'fr' : 'en',
            'theme' => preg_replace('/[^\w-]/', '', $setting('customer_portal_theme')),
            'logo' => $logo === '' ? '' : '/storage/'.$logo,
            'version' => fn (string $name): string => $this->version($this->path($name)),
            'styles' => array_map($this->version(...), Registry::allStyles()),
        ])->withHeaders([
            'Content-Security-Policy' => self::POLICY,
            'Referrer-Policy' => 'same-origin',
            'X-Content-Type-Options' => 'nosniff',
            'X-Frame-Options' => 'DENY',
            'Cache-Control' => 'no-store, private',
        ]);
    }

    public function asset(string $company, string $file): BinaryFileResponse
    {
        abort_unless(isset(self::ASSETS[$file]) && is_file($this->path($file)), 404);

        return response()->file($this->path($file), [
            'Content-Type' => self::ASSETS[$file].'; charset=utf-8', 'X-Content-Type-Options' => 'nosniff', 'Cache-Control' => 'public, max-age=31536000, immutable',
        ]);
    }

    private function version(string $path): string
    {
        return is_file($path) ? substr((string) hash_file('sha256', $path), 0, 12) : '';
    }

    private function path(string $file): string
    {
        return module_path('BuildingProjects', 'dist/'.$file);
    }
}
