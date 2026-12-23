<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * A contractor type or a trade, in a list the company edits itself.
 *
 * @property int $id
 * @property int $company_id
 * @property string $kind
 * @property string $label
 */
class Option extends Model
{
    public const KINDS = ['type', 'trade'];

    protected $table = 'bpr_options';

    protected $fillable = ['company_id', 'kind', 'label'];
}
