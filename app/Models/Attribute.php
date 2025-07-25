<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attribute extends Model
{
    /**
     * Attribute's table name
     * @var string
     */
    protected $table = 'attribute';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'value',
        'parent_id'
    ];

    /**
     * The 'value' will be automatically cast to and form an array.
     * @var array
     */
    protected $casts = [
        'value' => 'array'
    ];

    /**
     * Get the parent of attribute.
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<Category, Attribute>
     */
    public function parent()
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }
}
