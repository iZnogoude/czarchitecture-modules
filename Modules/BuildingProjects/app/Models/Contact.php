<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @property int $id
 * @property int $contractor_id
 * @property string $name
 * @property string|null $role
 * @property string|null $email
 * @property string|null $phone
 * @property Account|null $account
 * @property Contractor|null $contractor
 */
class Contact extends Model
{
    protected $table = 'bpr_contacts';

    protected $fillable = ['position', 'name', 'role', 'email', 'phone'];

    /** @return BelongsTo<Contractor, $this> */
    public function contractor(): BelongsTo
    {
        return $this->belongsTo(Contractor::class);
    }

    /** @return HasOne<Account, $this> */
    public function account(): HasOne
    {
        return $this->hasOne(Account::class);
    }
}
