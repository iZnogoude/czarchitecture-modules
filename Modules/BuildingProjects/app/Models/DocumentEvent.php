<?php

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

/**
 * @property string $kind
 * @property array<string, mixed> $data
 * @property string $user_name
 * @property CarbonImmutable $created_at
 */
class DocumentEvent extends Model
{
    public const UPDATED_AT = null;

    protected $table = 'bpr_document_events';

    protected $fillable = ['kind', 'data', 'user_name'];

    protected function casts(): array
    {
        return ['data' => 'array', 'created_at' => 'immutable_datetime'];
    }
}
