<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'first_name', 'last_name', 'email', 'company',
        'project_type', 'timeline', 'budget', 'goals',
        'tags', 'notes', 'assignee', 'status', 'responded_at'
    ];

    protected $casts = [
        'tags' => 'array',
        'responded_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
