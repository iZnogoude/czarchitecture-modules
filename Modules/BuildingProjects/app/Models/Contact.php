<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string $name
 * @property string|null $role
 * @property string|null $email
 * @property string|null $phone
 */
class Contact extends Model
{
    protected $table = 'bpr_contacts';

    protected $fillable = ['position', 'name', 'role', 'email', 'phone'];
}
