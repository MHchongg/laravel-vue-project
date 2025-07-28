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
}
