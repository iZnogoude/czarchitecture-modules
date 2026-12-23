<?php

namespace Modules\BuildingProjects\Services;

use Illuminate\Support\Facades\RateLimiter;

/** How often one can try, on the pages open to anyone. */
final class Attempts
{
    /** Per action: what is counted together, how many, in how many seconds. */
    private const LIMITS = [
        'sign-in' => [['email+ip', 5, 60], ['email', 30, 3600], ['ip', 40, 600]],
        'forgot' => [['email', 3, 3600], ['ip', 10, 3600]],
        'link' => [['ip', 30, 600]],
    ];

    /** Counts this attempt first, so that attempts sent together are all counted. */
    public function tooMany(string $action, int $company, ?string $ip, string $email = ''): bool
    {
        $over = false;
        foreach (self::LIMITS[$action] as [$scope, $max, $seconds]) {
            $over = RateLimiter::hit($this->key($action, $scope, $company, $ip, $email), $seconds) > $max || $over;
        }

        return $over;
    }

    public function succeeded(string $action, int $company, ?string $ip, string $email): void
    {
        RateLimiter::clear($this->key($action, 'email+ip', $company, $ip, $email));
    }

    private function key(string $action, string $scope, int $company, ?string $ip, string $email): string
    {
        $who = array_filter(['email' => Accounts::normal($email), 'ip' => $ip], fn (string $part): bool => str_contains($scope, $part), ARRAY_FILTER_USE_KEY);

        return 'building-projects:'.hash('sha256', implode('|', [$action, $scope, $company, ...array_values($who)]));
    }
}
