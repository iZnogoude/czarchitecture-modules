<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;

/**
 * Access of one contact of a contractor to the contractors' portal. It opens nothing
 * else: neither the back office nor the customer portal knows these accounts.
 *
 * @property int $id
 * @property int $company_id
 * @property int $contact_id
 * @property string $email lower case
 * @property string|null $password
 * @property string|null $token
 * @property CarbonImmutable|null $token_until
 * @property CarbonImmutable|null $invited_at
 * @property CarbonImmutable|null $cut_at
 * @property CarbonImmutable|null $last_seen_at
 * @property Contact|null $contact
 */
class Account extends Authenticatable
{
    protected $table = 'bpr_accounts';

    protected $fillable = ['company_id', 'contact_id', 'email', 'password', 'token', 'token_until', 'invited_at', 'cut_at', 'last_seen_at'];

    protected $hidden = ['password', 'token'];

    protected function casts(): array
    {
        return [
            'company_id' => 'integer', 'password' => 'hashed', 'token_until' => 'immutable_datetime',
            'invited_at' => 'immutable_datetime', 'cut_at' => 'immutable_datetime', 'last_seen_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsTo<Contact, $this> */
    public function contact(): BelongsTo
    {
        return $this->belongsTo(Contact::class);
    }

    /** active | invited | expired | cut */
    public function state(): string
    {
        return match (true) {
            $this->password !== null => 'active',
            $this->cut_at !== null => 'cut',
            $this->token !== null && $this->token_until?->isFuture() => 'invited',
            default => 'expired',
        };
    }

    /** No "remember me": nothing to store. */
    public function getRememberTokenName(): string
    {
        return '';
    }
}
