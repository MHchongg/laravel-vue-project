<?php

namespace App\Services;

use App\Contracts\UserInterface;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class UserService implements UserInterface
{
    public function get(Request $request): JsonResponse
    {
        return response()->json([
            'message' => 'Get user successfully',
            'user' => $request->user()->only(['id', 'name', 'email', 'created_at'])
        ]);
    }
}