<?php

use App\Http\Controllers\AclController;
use App\Http\Controllers\AttributeController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\TrademarkController;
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

Route::controller(TrademarkController::class)->group(function() {
    Route::middleware('auth:sanctum')->group(function() {
        Route::get('/trademark', 'get');
        Route::post('/trademark/store', 'store');
        Route::put('/trademark/update', 'update');
        Route::delete('/trademark/delete/{trademark}', 'delete');
    });
});

Route::controller(CategoryController::class)->group(function() {
    Route::middleware('auth:sanctum')->group(function() {
        Route::get('/category', 'get');
    });
});

Route::controller(AttributeController::class)->group(function() {
    Route::middleware('auth:sanctum')->group(function() {
        Route::get('/attribute', 'get');
        Route::post('/attribute/store', 'store');
        Route::put('/attribute/update', 'update');
        Route::delete('/attribute/delete/{attribute}', 'delete');
    });
});

Route::controller(AclController::class)->group(function() {
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/acl/users', 'users');
        Route::post('/acl/users/create', 'createUser');
        Route::put('/acl/users/update', 'updateUser');
        Route::get('/acl/roles', 'roles');
        Route::put('/acl/user/role/update', 'updateUserRole');
        Route::post('/acl/user/delete', 'deleteUsers');
        Route::post('/acl/role/create', 'createRole');
        Route::patch('/acl/role/update', 'updateRole');
        Route::get('/acl/permissions', 'permissions');
        Route::put('/acl/role/permissions/update', 'updateRolePermissions');
        Route::delete('/acl/role/delete/{role}', 'deleteRole');
    });
});

Route::fallback(function () {
    return response()->json(['message' => 'The requested resource could not be found.'], 404);
});