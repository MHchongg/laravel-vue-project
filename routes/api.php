<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/test', function (Request $request) {
    return response()->json(['message' => 'test successfully']);
});

Route::fallback(function () {
    return response()->json(['message' => 'The requested resource could not be found.'], 404);
});