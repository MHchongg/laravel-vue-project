<?php

namespace App\Contracts;

use App\Models\Attribute;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

interface AttributeInterface
{
    /**
     * Get the attributes
     * 
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function get (Request $request): JsonResponse;

    /**
     * Add a new attribute.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function store (Request $request): JsonResponse;

    /**
     * Update an existing attribute.
     * @param \Illuminate\Http\Request $request
     * @return JsonResponse
     */
    public function update (Request $request): JsonResponse;

    /**
     * Delete an existing attribute
     * @param \App\Models\Attribute $attribute
     * @return JsonResponse
     */
    public function delete (Attribute $attribute): JsonResponse;
}