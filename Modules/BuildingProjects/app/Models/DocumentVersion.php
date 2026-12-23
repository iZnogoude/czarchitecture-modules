<?php

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $number
 * @property int|null $amount in hundredths
 * @property string $file_name
 * @property string $path
 * @property int $size
 * @property string $sha256
 * @property string $user_name
 * @property CarbonImmutable $created_at
 */
class DocumentVersion extends Model
{
    protected $table = 'bpr_document_versions';

    protected $fillable = ['number', 'amount', 'file_name', 'path', 'size', 'sha256', 'user_name'];

    protected function casts(): array
    {
        return ['number' => 'integer', 'amount' => 'integer', 'size' => 'integer'];
    }
}
