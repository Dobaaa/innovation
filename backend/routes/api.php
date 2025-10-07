<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TaskController;
use App\Http\Controllers\Api\UserController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    
    // Task routes
    Route::get('/tasks/statistics', [TaskController::class, 'statistics']);
    Route::post('/tasks/{task}/toggle-completion', [TaskController::class, 'toggleCompletion']);
    Route::apiResource('tasks', TaskController::class);
    
    // User routes
    Route::get('/users/search', [UserController::class, 'search']);
    Route::get('/users', [UserController::class, 'index']);
});
