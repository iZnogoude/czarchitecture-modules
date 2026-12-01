<?php

declare(strict_types=1);

namespace Modules\Demandes\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Définition du questionnaire d'une société (questions du site, telles qu'importées).
 *
 * @property int $company_id
 * @property list<array<string, mixed>> $questions
 */
class Questionnaire extends Model
{
    protected $table = 'dem_questionnaires';

    protected $dateFormat = 'Y-m-d H:i:sP';

    protected $fillable = ['company_id', 'questions'];

    protected function casts(): array
    {
        return ['questions' => 'array'];
    }
}
