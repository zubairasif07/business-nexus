<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CollaborationRequestController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\DocumentController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Public Routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Authenticated Routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth actions
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);

    // Matchmaking / Profiles
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/{id}', [UserController::class, 'show']);

    // Collaboration Requests
    Route::get('/collaboration-requests', [CollaborationRequestController::class, 'index']);
    Route::post('/collaboration-requests', [CollaborationRequestController::class, 'store']);
    Route::put('/collaboration-requests/{id}', [CollaborationRequestController::class, 'update']);

    // Chat / Messaging
    Route::get('/conversations', [MessageController::class, 'getConversations']);
    Route::get('/messages/{partnerId}', [MessageController::class, 'getMessagesWith']);
    Route::post('/messages', [MessageController::class, 'store']);

    // Document Management
    Route::get('/documents', [DocumentController::class, 'index']);
    Route::post('/documents', [DocumentController::class, 'store']);
    Route::put('/documents/{id}', [DocumentController::class, 'update']);
    Route::delete('/documents/{id}', [DocumentController::class, 'destroy']);
});
