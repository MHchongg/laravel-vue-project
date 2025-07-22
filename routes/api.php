<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::controller(AuthController::class)->group(function() {
    Route::post('/login', 'login')->name('login');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', 'logout')->name('logout');
    });
});

Route::controller(UserController::class)->group(function() {
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', 'get');
    });
});

Route::fallback(function () {
    return response()->json(['message' => 'The requested resource could not be found.'], 404);
});