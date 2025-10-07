<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class TaskController extends Controller
{
    /**
     * Get tasks assigned to the authenticated user
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        
        $query = Task::assignedTo($user->id)
            ->with(['creator', 'assignee'])
            ->orderBy('due_date', 'asc');

        // Filter by status
        if ($request->has('status') && $request->status !== '') {
            $query->byStatus($request->status);
        }

        // Filter by priority
        if ($request->has('priority') && $request->priority !== '') {
            $query->byPriority($request->priority);
        }

        // Filter by date range
        if ($request->has('date_from') && !empty($request->date_from)) {
            $query->where('due_date', '>=', $request->date_from);
        }

        if ($request->has('date_to') && !empty($request->date_to)) {
            $query->where('due_date', '<=', $request->date_to);
        }

        $tasks = $query->get();

        // Add computed status to each task
        $tasks->each(function ($task) {
            $task->status = $task->status;
            $task->status_color = $task->status_color;
            $task->priority_color = $task->priority_color;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'tasks' => $tasks
            ]
        ]);
    }

    /**
     * Create a new task
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'required|date|after_or_equal:today',
            'priority' => 'required|in:low,medium,high',
            'assignee_email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Find assignee by email
            $assignee = User::where('email', $request->assignee_email)->first();

            $task = Task::create([
                'creator_id' => $request->user()->id,
                'assignee_id' => $assignee->id,
                'title' => $request->title,
                'description' => $request->description,
                'due_date' => $request->due_date,
                'priority' => $request->priority,
            ]);

            $task->load(['creator', 'assignee']);

            return response()->json([
                'success' => true,
                'message' => 'Task created successfully',
                'data' => [
                    'task' => $task
                ]
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create task',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get a specific task
     */
    public function show(Request $request, $id): JsonResponse
    {
        $user = $request->user();
        
        $task = Task::assignedTo($user->id)
            ->with(['creator', 'assignee'])
            ->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Task not found'
            ], 404);
        }

        // Add computed attributes
        $task->status = $task->status;
        $task->status_color = $task->status_color;
        $task->priority_color = $task->priority_color;

        return response()->json([
            'success' => true,
            'data' => [
                'task' => $task
            ]
        ]);
    }

    /**
     * Update a task
     */
    public function update(Request $request, $id): JsonResponse
    {
        $user = $request->user();
        
        $task = Task::assignedTo($user->id)->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Task not found'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'sometimes|required|date|after_or_equal:today',
            'priority' => 'sometimes|required|in:low,medium,high',
            'is_completed' => 'sometimes|boolean',
            'assignee_email' => 'sometimes|required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Only creator can reassign tasks
            if ($request->has('assignee_email') && $task->creator_id !== $user->id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Only the task creator can reassign tasks'
                ], 403);
            }

            $updateData = $request->only(['title', 'description', 'due_date', 'priority', 'is_completed']);

            if ($request->has('assignee_email')) {
                $assignee = User::where('email', $request->assignee_email)->first();
                $updateData['assignee_id'] = $assignee->id;
            }

            $task->update($updateData);
            $task->load(['creator', 'assignee']);

            return response()->json([
                'success' => true,
                'message' => 'Task updated successfully',
                'data' => [
                    'task' => $task
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update task',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a task
     */
    public function destroy(Request $request, $id): JsonResponse
    {
        $user = $request->user();
        
        $task = Task::where(function($query) use ($user) {
            $query->where('assignee_id', $user->id)
                  ->orWhere('creator_id', $user->id);
        })->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Task not found'
            ], 404);
        }

        try {
            $task->delete();

            return response()->json([
                'success' => true,
                'message' => 'Task deleted successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete task',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Toggle task completion status
     */
    public function toggleCompletion(Request $request, $id): JsonResponse
    {
        $user = $request->user();
        
        $task = Task::assignedTo($user->id)->find($id);

        if (!$task) {
            return response()->json([
                'success' => false,
                'message' => 'Task not found'
            ], 404);
        }

        try {
            $task->update(['is_completed' => !$task->is_completed]);
            $task->load(['creator', 'assignee']);

            return response()->json([
                'success' => true,
                'message' => 'Task completion status updated',
                'data' => [
                    'task' => $task
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update task completion status',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get task statistics for dashboard
     */
    public function statistics(Request $request): JsonResponse
    {
        $user = $request->user();
        
        $stats = [
            'total' => Task::assignedTo($user->id)->count(),
            'completed' => Task::assignedTo($user->id)->where('is_completed', true)->count(),
            'pending' => Task::assignedTo($user->id)->where('is_completed', false)->count(),
            'due_today' => Task::assignedTo($user->id)
                ->where('is_completed', false)
                ->whereDate('due_date', Carbon::today())
                ->count(),
            'overdue' => Task::assignedTo($user->id)
                ->where('is_completed', false)
                ->where('due_date', '<', Carbon::today())
                ->count(),
        ];

        return response()->json([
            'success' => true,
            'data' => [
                'statistics' => $stats
            ]
        ]);
    }
}
