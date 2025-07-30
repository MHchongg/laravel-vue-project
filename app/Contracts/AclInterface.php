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

    /**
     * Get all roles.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function roles (Request $request): JsonResponse;

    /**
     * Update an user's roles.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function updateUserRole (Request $request): JsonResponse;

    /**
     * Delete users.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function deleteUsers (Request $request): JsonResponse;

    /**
     * Create a new role.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function createRole (Request $request): JsonResponse;

    /**
     * Update role's name
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function updateRole (Request $request): JsonResponse;
}