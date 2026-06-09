<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CollaborationRequest extends Model
{
    use HasFactory;

    protected $fillable = [
        'investorId',
        'entrepreneurId',
        'message',
        'status',
    ];

    /**
     * Get the investor who sent the request.
     */
    public function investor()
    {
        return $this->belongsTo(User::class, 'investorId');
    }

    /**
     * Get the entrepreneur who received the request.
     */
    public function entrepreneur()
    {
        return $this->belongsTo(User::class, 'entrepreneurId');
    }
}
