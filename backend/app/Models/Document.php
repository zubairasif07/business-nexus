<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Document extends Model
{
    use HasFactory;

    protected $fillable = [
        'ownerId',
        'name',
        'type',
        'size',
        'shared',
        'url',
    ];

    protected $casts = [
        'shared' => 'boolean',
    ];

    /**
     * Get the user who owns the document.
     */
    public function owner()
    {
        return $this->belongsTo(User::class, 'ownerId');
    }
}
