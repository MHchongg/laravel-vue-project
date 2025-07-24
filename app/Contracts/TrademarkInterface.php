<?php

namespace App\Contracts;

use App\Models\Trademark;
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

    /**
     * Delete a trademark
     * @param \App\Models\Trademark $trademark
     * @return JsonResponse
     */
    public function delete (Trademark $trademark): JsonResponse;
}