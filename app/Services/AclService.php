<?php

namespace App\Services;

use App\Contracts\AclInterface;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AclService implements AclInterface
{
    public function users(Request $request): JsonResponse
    {
        $limit = (int) $request->query('limit', 5);

        $users = User::with(['roles:id,name'])
            ->select(['id', 'name', 'email', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->paginate($limit, ['*'], 'page')
            ->through(function ($user) {
                return array_merge(
                    $user->toArray(),
                    [
                        'roles' => $user->roles->map->except(['pivot']),
                    ]
                );
            });

        return response()->json([
            'message' => 'Get all users successfully',
            'data' => [
                'records' => $users->items(),
                'total' => $users->total(),
            ]
        ]);
    }

    public function createUser(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'min:5'],
            'email' => ['required', 'email', 'unique:users,email']
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['email'])
        ]);

        return response()->json([
            'message' => 'Create new user successfully',
        ]);
    }

    public function updateUser(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['required', 'exists:users,id'],
            'name' => ['required', 'min:5'],
            'email' => ['required', 'email', Rule::unique('users', 'email')->ignore($request->id)]
        ]);

        User::find($validated['id'])->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);
        
        return response()->json([
            'message' => 'Update user successfully',
        ]);
    }
}