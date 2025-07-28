<?php

namespace App\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface AclInterface
{
    /**
     * Get all users
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function users (Request $request): JsonResponse;
}