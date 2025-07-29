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

    /**
     * Create a new user
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function createUser (Request $request): JsonResponse;

    /**
     * Update user.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function updateUser (Request $request): JsonResponse;
}