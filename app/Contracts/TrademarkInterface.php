<?php

namespace App\Contracts;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface TrademarkInterface
{
    /**
     * Get trademarks.
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function get (Request $request): JsonResponse;

    /**
     * Add a new trademark
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function store (Request $request): JsonResponse;
    
    /**
     * Update a current trademark
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function update (Request $request): JsonResponse;
}