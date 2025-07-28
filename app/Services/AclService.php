<?php

namespace App\Services;

use App\Contracts\AclInterface;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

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
}