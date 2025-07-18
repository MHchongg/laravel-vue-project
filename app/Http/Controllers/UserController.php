<?php

namespace App\Http\Controllers;

use App\Contracts\UserInterface;
use Illuminate\Http\Request;

class UserController extends Controller
{
    protected UserInterface $userService;

    public function __construct(UserInterface $userService)
    {
        $this->userService = $userService;
    }

    public function get(Request $request)
    {
        return $this->userService->get($request);
    }
}
