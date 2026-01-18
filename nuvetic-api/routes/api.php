<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Authentication Routes (Public)
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login'])->name('login');

/*
|--------------------------------------------------------------------------
| Public API Routes
|--------------------------------------------------------------------------
| These routes are accessible without authentication
*/

// Public content pages (for frontend to fetch)
Route::get('/content/{pageKey}', [ContentController::class, 'getContent']);

// Public settings (for frontend to fetch)
Route::get('/settings/{settingKey?}', [SettingController::class, 'getSettings']);

// Public lead submission (contact form)
Route::post('/leads', [LeadController::class, 'store']);

/*
|--------------------------------------------------------------------------
| Protected Admin API Routes
|--------------------------------------------------------------------------
| These routes require Sanctum authentication
*/

Route::middleware('auth:sanctum')->group(function () {
    // Auth endpoints
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/verify-token', [AuthController::class, 'verifyToken']);
    Route::get('/profile', [AuthController::class, 'getProfile']);
    
    // Admin content management
    Route::prefix('admin/content')->group(function () {
        Route::get('/', [ContentController::class, 'getAllContent']);
        Route::put('/homepage', [ContentController::class, 'updateContent'])->defaults('pageKey', 'homepage');
        Route::put('/services', [ContentController::class, 'updateContent'])->defaults('pageKey', 'services');
        Route::put('/work', [ContentController::class, 'updateContent'])->defaults('pageKey', 'work');
        Route::put('/about', [ContentController::class, 'updateContent'])->defaults('pageKey', 'about');
        Route::put('/process', [ContentController::class, 'updateContent'])->defaults('pageKey', 'process');
        Route::put('/insights', [ContentController::class, 'updateContent'])->defaults('pageKey', 'insights');
        Route::put('/contact', [ContentController::class, 'updateContent'])->defaults('pageKey', 'contact');
        Route::put('/chatbot', [ContentController::class, 'updateContent'])->defaults('pageKey', 'chatbot');
    });

    // Admin leads management
    Route::prefix('admin/leads')->group(function () {
        Route::get('/', [LeadController::class, 'index']);
        Route::post('/{id}/send-email', [LeadController::class, 'sendEmail']);
        Route::put('/{id}', [LeadController::class, 'update']);
        Route::delete('/{id}', [LeadController::class, 'destroy']);
    });

    // Admin settings management
    Route::prefix('admin/settings')->group(function () {
        Route::put('/{settingKey}', [SettingController::class, 'updateSettings']);
    });

    // Admin users management
    Route::prefix('admin/users')->group(function () {
        Route::get('/', [UserController::class, 'index']);
        Route::post('/', [UserController::class, 'store']);
        Route::put('/{id}', [UserController::class, 'update']);
        Route::delete('/{id}', [UserController::class, 'destroy']);
    });
});
