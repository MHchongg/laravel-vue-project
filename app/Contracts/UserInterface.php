<?php

namespace App\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface UserInterface
{
    /**
     * Get current authenticated user's info.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function get (Request $request): JsonResponse;
}