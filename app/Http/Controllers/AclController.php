<?php

namespace App\Http\Controllers;

use App\Contracts\AclInterface;
use Illuminate\Http\Request;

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
}
