<?php

namespace App\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface CategoryInterface
{
    /**
     * Get categories.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function get (Request $request): JsonResponse;
}