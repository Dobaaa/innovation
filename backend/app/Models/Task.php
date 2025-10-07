<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Carbon\Carbon;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'creator_id',
        'assignee_id',
        'title',
        'description',
        'due_date',
        'priority',
        'is_completed'
    ];

    protected $casts = [
        'due_date' => 'date',
        'is_completed' => 'boolean'
    ];

    /**
     * Get the user who created the task
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    /**
     * Get the user assigned to the task
     */
    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assignee_id');
    }

    /**
     * Get the dynamic status based on completion and due date
     */
    public function getStatusAttribute(): string
    {
        if ($this->is_completed) {
            return 'Done';
        }

        $today = Carbon::today();
        $dueDate = Carbon::parse($this->due_date);

        if ($dueDate->lt($today)) {
            return 'Missed/Late';
        }

        if ($dueDate->isToday()) {
            return 'Due Today';
        }

        return 'Upcoming';
    }

    /**
     * Get priority color for UI
     */
    public function getPriorityColorAttribute(): string
    {
        return match($this->priority) {
            'high' => 'danger',
            'medium' => 'warning',
            'low' => 'success',
            default => 'secondary'
        };
    }

    /**
     * Get status color for UI
     */
    public function getStatusColorAttribute(): string
    {
        return match($this->status) {
            'Done' => 'success',
            'Missed/Late' => 'danger',
            'Due Today' => 'warning',
            'Upcoming' => 'info',
            default => 'secondary'
        };
    }

    /**
     * Scope to get tasks assigned to a specific user
     */
    public function scopeAssignedTo($query, $userId)
    {
        return $query->where('assignee_id', $userId);
    }

    /**
     * Scope to filter by status
     */
    public function scopeByStatus($query, $status)
    {
        if ($status === 'Done') {
            return $query->where('is_completed', true);
        }

        if ($status === 'Missed/Late') {
            return $query->where('is_completed', false)
                        ->where('due_date', '<', Carbon::today());
        }

        if ($status === 'Due Today') {
            return $query->where('is_completed', false)
                        ->whereDate('due_date', Carbon::today());
        }

        if ($status === 'Upcoming') {
            return $query->where('is_completed', false)
                        ->where('due_date', '>', Carbon::today());
        }

        return $query;
    }

    /**
     * Scope to filter by priority
     */
    public function scopeByPriority($query, $priority)
    {
        return $query->where('priority', $priority);
    }
}
