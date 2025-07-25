<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    /**
     * Category's table name
     * @var string
     */
    protected $table = "category";

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'parent_id',
        'level'
    ];

    /**
     * Return Category's parent
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<Category, Category>
     */
    public function parent()
    {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    /**
     * Return Category's children
     * @return \Illuminate\Database\Eloquent\Relations\HasMany<Category, Category>
     */
    public function children()
    {
        return $this->hasMany(Category::class, 'parent_id');
    }

    /**
     * Return category's attributes
     * @return \Illuminate\Database\Eloquent\Relations\HasMany<Attribute, Category>
     */
    public function attributes()
    {
        return $this->hasMany(Attribute::class, 'parent_id');
    }
}
