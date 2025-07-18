<?php

namespace App\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface AuthInterface
{
    /**
     * Handle user login request and issue a new access token.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function login (Request $request): JsonResponse;

    /**
     * Hanlde user registration request and issue a new access token.
     * 
     * Validates the incoming request data, creates a new user, 
     * generates a personal access token, and returns it in the response.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function register (Request $request): JsonResponse;
    
    /**
     * Handle user logout request and revoke the current access token.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function logout (Request $request): JsonResponse;
}