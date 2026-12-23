<?php

namespace Modules\BuildingProjects\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property int $company_id
 * @property string $label
 * @property bool $from_contractor
 */
class DocumentType extends Model
{
    protected $table = 'bpr_document_types';

    protected $fillable = ['company_id', 'label', 'from_contractor'];

    protected function casts(): array
    {
        return ['from_contractor' => 'boolean'];
    }

    /** @return HasMany<TypeStep, $this> */
    public function steps(): HasMany
    {
        return $this->hasMany(TypeStep::class, 'type_id')->orderBy('position');
    }

    /** A document of this type cannot exist without naming a contractor. */
    public function needsContractor(): bool
    {
        return $this->from_contractor || $this->steps->contains('actor', 'contractor') || $this->steps->contains('action', 'handover');
    }

    /** The contractor can start one from their portal. */
    public function isDepositedByContractor(): bool
    {
        $first = $this->steps->first();

        return $first?->actor === 'contractor' && $first->action === 'deposit';
    }
}
