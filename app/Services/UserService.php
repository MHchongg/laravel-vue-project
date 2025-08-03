<?php

namespace App\Services;

use App\Contracts\UserInterface;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class UserService implements UserInterface
{
    public function get(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'message' => 'Get user successfully',
            'user' => [
                ...$user->only(['id', 'name', 'email', 'created_at', 'updated_at']),
                'roles' => $user->roles->map->only(['id', 'name']),
                'permissions' => $user->getAllPermissions()->pluck('name'),
            ],
        ]);
    }
}