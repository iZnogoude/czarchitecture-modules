<?php

namespace Modules\BuildingProjects\Services;

use Closure;
use DateTimeInterface;
use DomainException;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Models\Contact;
use Modules\BuildingProjects\Models\Contractor;
use Throwable;

/**
 * Access of the contractors' contacts to their portal. Nobody at the office ever knows a
 * password: a link, sent by email, valid for a while and only once, sets it.
 */
final class Accounts
{
    /** Name of the guard, of its provider and of the key it keeps in the session. */
    public const GUARD = 'building-projects-contractor';

    public const INVITATION_DAYS = 7;

    private const RESET_MINUTES = 60;

    public function __construct(private readonly Notices $notices) {}

    /** Gives access to a contact, or sends the invitation again. */
    public function invite(int $company, int $contractorId, int $contactId): void
    {
        [$account, $token] = DB::transaction(function () use ($company, $contractorId, $contactId): array {
            $contact = $this->contact($company, $contractorId, $contactId);
            if ($contact->contractor?->archived_at !== null) {
                throw new DomainException('contractor_archived');
            }
            $email = self::normal((string) $contact->email);
            if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
                throw new DomainException('contact_no_email');
            }
            $account = $contact->account ?? new Account(['company_id' => $company, 'contact_id' => $contact->id, 'email' => $email]);
            if ($account->password !== null) {
                throw new DomainException('already_active');
            }
            if ($account->invited_at?->gt(now()->subMinute())) {
                throw new DomainException('just_notified');
            }
            if (! $account->exists && Account::query()->where('company_id', $company)->where('email', $email)->exists()) {
                throw new DomainException('email_used');
            }
            $token = $this->newToken($account, now()->addDays(self::INVITATION_DAYS));
            $account->fill(['invited_at' => now(), 'cut_at' => null])->save();

            return [$account, $token];
        });

        try {
            $this->notices->invite($account, $token);
        } catch (Throwable $e) {
            report($e);
            $account->fill(['token' => null, 'token_until' => null, 'invited_at' => null])->save();
            throw new DomainException('invitation_not_sent');
        }
    }

    /** At once: sessions already open stop at their next request. */
    public function cut(int $company, int $contractorId, int $contactId): void
    {
        DB::transaction(function () use ($company, $contractorId, $contactId): void {
            $this->contact($company, $contractorId, $contactId)->account
                ?->fill(['password' => null, 'token' => null, 'token_until' => null, 'invited_at' => null, 'cut_at' => now()])->save();
        });
    }

    /** Null for an unknown address, a wrong password, a cut access or an archived contractor: never says which. */
    public function check(int $company, string $email, string $password): ?Account
    {
        $account = $this->usable($company, fn (Builder $q) => $q->where('email', self::normal($email))->whereNotNull('password'))->first();
        // The same work whether or not the address is known: the time taken tells nothing.
        $known = $account->password ?? Cache::rememberForever('building-projects.no-account', fn (): string => Hash::make(Str::random(40)));

        return Hash::check($password, $known) ? $account : null;
    }

    /** Sends a link to choose another password, if this address has an access. */
    public function forgot(int $company, string $email): void
    {
        $account = $this->usable($company, fn (Builder $q) => $q->where('email', self::normal($email))->whereNull('cut_at'))->first();
        if ($account === null) {
            return;
        }
        // An invitation still unused keeps its longer validity.
        $token = $this->newToken($account, $account->password === null ? now()->addDays(self::INVITATION_DAYS) : now()->addMinutes(self::RESET_MINUTES));
        $account->save();
        $account->password === null ? $this->notices->invite($account, $token) : $this->notices->passwordLink($account, $token, self::RESET_MINUTES);
    }

    /** Whose link this is, while it is valid. */
    public function holder(int $company, string $token): ?Account
    {
        return $this->byToken($company, $token)->first();
    }

    public function choosePassword(int $company, string $token, string $password): ?Account
    {
        return DB::transaction(function () use ($company, $token, $password): ?Account {
            $account = $this->byToken($company, $token)->lockForUpdate()->first();
            $account?->fill(['password' => $password, 'token' => null, 'token_until' => null])->save();

            return $account;
        });
    }

    /** What a session must still match: another password, or a cut access, ends it. */
    public function sessionKey(Account $account): string
    {
        return hash_hmac('sha256', "{$account->id}|{$account->password}", (string) config('app.key'));
    }

    /**
     * Those who can sign in for a contractor.
     *
     * @return Collection<int, Account>
     */
    public static function active(int $contractor): Collection
    {
        return Account::query()->whereNotNull('password')
            ->whereHas('contact', fn (Builder $q) => $q->where('contractor_id', $contractor)->whereHas('contractor', fn (Builder $c) => $c->whereNull('archived_at')))
            ->orderBy('id')->get();
    }

    public static function normal(string $email): string
    {
        return mb_strtolower(trim($email));
    }

    /** Only its hash is stored: a copy of the database opens nothing. */
    private function newToken(Account $account, DateTimeInterface $until): string
    {
        $token = Str::random(64);
        $account->fill(['token' => hash('sha256', $token), 'token_until' => $until]);

        return $token;
    }

    /** @return Builder<Account> */
    private function byToken(int $company, string $token): Builder
    {
        return $this->usable($company, fn (Builder $q) => $q->where('token', hash('sha256', $token))->where('token_until', '>', now()));
    }

    /**
     * @param  Closure(Builder): mixed  $which
     * @return Builder<Account>
     */
    private function usable(int $company, Closure $which): Builder
    {
        return Account::query()->where('company_id', $company)->where($which)->with('contact.contractor')
            ->whereHas('contact.contractor', fn (Builder $q) => $q->whereNull('archived_at'));
    }

    private function contact(int $company, int $contractorId, int $contactId): Contact
    {
        $contractor = Contractor::query()->where('company_id', $company)->lockForUpdate()->findOrFail($contractorId);
        $contact = $contractor->contacts()->with('account')->findOrFail($contactId);

        return $contact->setRelation('contractor', $contractor);
    }
}
