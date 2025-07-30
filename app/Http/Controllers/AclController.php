<?php

namespace App\Http\Controllers;

use App\Contracts\AclInterface;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class AclController extends Controller
{
    protected AclInterface $aclService;

    public function __construct(AclInterface $aclService)
    {
        $this->aclService = $aclService;
    }

    public function users(Request $request)
    {
        return $this->aclService->users($request);
    }

    public function createUser(Request $request)
    {
        return $this->aclService->createUser($request);
    }

    public function updateUser(Request $request)
    {
        return $this->aclService->updateUser($request);
    }

    public function roles(Request $request)
    {
        return $this->aclService->roles($request);
    }

    public function updateUserRole(Request $request)
    {
        return $this->aclService->updateUserRole($request);
    }

    public function deleteUsers(Request $request)
    {
        return $this->aclService->deleteUsers($request);
    }

    public function createRole(Request $request)
    {
        return $this->aclService->createRole($request);
    }

    public function updateRole(Request $request)
    {
        return $this->aclService->updateRole($request);
    }

    public function permissions(Request $request)
    {
        return $this->aclService->permissions($request);
    }

    public function updateRolePermissions(Request $request)
    {
        return $this->aclService->updateRolePermissions($request);
    }

    public function deleteRole(Role $role)
    {
        return $this->aclService->deleteRole($role);
    }
}
