<?php

namespace App\Services;

use App\Contracts\AclInterface;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class AclService implements AclInterface
{
    public function users(Request $request): JsonResponse
    {
        $limit = (int) $request->query('limit', 5);
        $search = $request->query('name', '');

        $users = User::with(['roles:id,name'])
            ->select(['id', 'name', 'email', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->where('name', 'ILIKE', "%{$search}%")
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

    public function roles(Request $request): JsonResponse
    {
        $limit = (int) $request->query('limit');
        $search = $request->query('name', '');

        if ($limit) {
            $roles = Role::select(['id', 'name', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->where('name', 'ILIKE', "%{$search}%")
            ->paginate($limit, ['*'], 'page');

            $records = $roles->items();
            $total = $roles->total();
        }
        else {
            $records = Role::all(['id', 'name', 'created_at', 'updated_at']);
            $total = count($records);
        }

        return response()->json([
            'message' => 'Get all roles successfully',
            'data' => [
                'records' => $records,
                'total' => $total,
            ]
        ]);
    }

    public function updateUserRole(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'roles' => ['present', 'array'],
            'roles.*' => ['integer', 'exists:roles,id'],
            'user_id' => ['required', 'integer', 'exists:users,id']
        ]);

        $user = User::findOrFail($validated['user_id']);
        $roles = Role::whereIn('id', $validated['roles'])->get();

        $user->syncRoles($roles);

        return response()->json([
            'message' => 'Update user role successfully',
        ]);
    }

    public function deleteUsers(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,id'],
        ]);

        User::destroy($validated['user_ids']);

        return response()->json([
            'message' => 'Delete users successfully',
        ]);
    }

    public function createRole(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'min:4']
        ]);

        Role::create(['name' => $validated['name']]);

        return response()->json([
            'message' => 'Create new role successfully',
        ]);
    }

    public function updateRole(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['required', 'integer', 'exists:roles,id'],
            'name' => ['required', 'min:4'],
        ]);

        Role::find($validated['id'])->update([
            'name' => $validated['name']
        ]);

        return response()->json([
            'message' => 'Update role successfully',
        ]);
    }

    public function permissions(Request $request): JsonResponse
    {
        $limit = (int) $request->query('limit');
        $search = $request->query('name', '');

        if ($limit) {
            $permissions = Permission::select(['id', 'name', 'created_at', 'updated_at'])
            ->orderBy('id')
            ->where('name', 'ILIKE', "%{$search}%")
            ->paginate($limit, ['*'], 'page');

            $records = $permissions->items();
            $total = $permissions->total();
        }
        else {
            $validated = $request->validate([
                'role_id' => ['required', 'integer', 'exists:roles,id']
            ]);

            $rolePermissions = Role::find($validated['role_id'])->permissions->pluck('name')->toArray();

            $records = Permission::select(['id', 'name', 'created_at', 'updated_at'])
                ->orderBy('id')
                ->get()
                ->map(function ($permission) use ($rolePermissions) {
                    return [
                        ...$permission->toArray(),
                        'checked' => in_array($permission->name, $rolePermissions)
                    ];
                });

            $total = count($records);
        }

        return response()->json([
            'message' => 'Get all permissions successfully',
            'data' => [
                'records' => $records,
                'total' => $total,
            ]
        ]);
    }

    public function updateRolePermissions(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'role_id' => ['required', 'integer', 'exists:roles,id'],
            'permission_ids' => ['present', 'array'],
            'permission_ids.*' => ['integer', 'exists:permissions,id']
        ]);

        Role::findOrFail($validated['role_id'])->syncPermissions($validated['permission_ids']);

        return response()->json([
            'message' => "Update role's permission successfully",
        ]);
    }

    public function deleteRole(Role $role): JsonResponse
    {
        $role->delete();

        return response()->json([
            'message' => 'Delete role successfully'
        ]);
    }
}