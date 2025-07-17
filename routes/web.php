<?php

use Illuminate\Support\Facades\Route;

Route::withoutMiddleware('web')->get('/{vue_capture?}', function () {
    return view('index');
})->where('vue_capture', '^(?!api/).*');
