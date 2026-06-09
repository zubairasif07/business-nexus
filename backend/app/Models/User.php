<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'avatarUrl',
        'bio',
        'isOnline',
        
        // Entrepreneur
        'startupName',
        'pitchSummary',
        'fundingNeeded',
        'industry',
        'location',
        'foundedYear',
        'teamSize',

        // Investor
        'investmentInterests',
        'investmentStage',
        'portfolioCompanies',
        'totalInvestments',
        'minimumInvestment',
        'maximumInvestment',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'isOnline' => 'boolean',
        'investmentInterests' => 'array',
        'investmentStage' => 'array',
        'portfolioCompanies' => 'array',
        'foundedYear' => 'integer',
        'teamSize' => 'integer',
        'totalInvestments' => 'integer',
        'email_verified_at' => 'datetime',
    ];

    /**
     * Get the collaboration requests received by entrepreneur.
     */
    public function receivedRequests()
    {
        return $this->hasMany(CollaborationRequest::class, 'entrepreneurId');
    }

    /**
     * Get the collaboration requests sent by investor.
     */
    public function sentRequests()
    {
        return $this->hasMany(CollaborationRequest::class, 'investorId');
    }

    /**
     * Get the messages sent by this user.
     */
    public function sentMessages()
    {
        return $this->hasMany(Message::class, 'senderId');
    }

    /**
     * Get the messages received by this user.
     */
    public function receivedMessages()
    {
        return $this->hasMany(Message::class, 'receiverId');
    }

    /**
     * Get the documents owned by this user.
     */
    public function documents()
    {
        return $this->hasMany(Document::class, 'ownerId');
    }
}
