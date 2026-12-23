<?php

namespace Modules\BuildingProjects\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @property int $id
 * @property int $company_id
 * @property int $project_id
 * @property int $type_id
 * @property int|null $contractor_id
 * @property string $name
 * @property string|null $currency
 * @property string $state filed | running | refused | done | dropped
 * @property string|null $closing_note why it stops, for the contractor
 * @property CarbonImmutable $created_at
 */
class Document extends Model
{
    protected $table = 'bpr_documents';

    protected $fillable = ['company_id', 'project_id', 'type_id', 'contractor_id', 'name', 'currency', 'state', 'closing_note'];

    /** @return BelongsTo<Project, $this> */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    /** @return BelongsTo<DocumentType, $this> */
    public function type(): BelongsTo
    {
        return $this->belongsTo(DocumentType::class);
    }

    /** @return BelongsTo<Contractor, $this> */
    public function contractor(): BelongsTo
    {
        return $this->belongsTo(Contractor::class);
    }

    /** @return HasMany<DocumentVersion, $this> */
    public function versions(): HasMany
    {
        return $this->hasMany(DocumentVersion::class)->orderByDesc('number');
    }

    /** @return HasOne<DocumentVersion, $this> */
    public function latestVersion(): HasOne
    {
        return $this->hasOne(DocumentVersion::class)->ofMany('number', 'max');
    }

    /** @return HasMany<DocumentStep, $this> */
    public function steps(): HasMany
    {
        return $this->hasMany(DocumentStep::class)->orderBy('position');
    }

    /** @return HasOne<DocumentStep, $this> */
    public function currentStep(): HasOne
    {
        return $this->hasOne(DocumentStep::class)->where('state', 'current');
    }

    /** @return HasMany<DocumentEvent, $this> */
    public function events(): HasMany
    {
        return $this->hasMany(DocumentEvent::class)->orderByDesc('id');
    }
}
