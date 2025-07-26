<?php

namespace App\Services;

use App\Contracts\AttributeInterface;
use App\Models\Attribute;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AttributeService implements AttributeInterface
{
    public function get(Request $request): JsonResponse
    {
        $attribute = [];

        if ($id = $request->query('id')) {
            $attribute = Category::find($id)->attributes()->get();
        }

        return response()->json([
            'message' => 'Get attributes successfully',
            'data' => [
                'attribute' => $attribute,
            ]
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required'],
            'value' => ['required', 'array'],
            'value.*' => ['string', 'distinct'],
            'parent_id' => ['required', 'integer', 'exists:category,id']
        ]);

        Attribute::create([
            'name' => $validated['name'],
            'value' => $validated['value'],
            'parent_id' => $validated['parent_id'],
        ]);

        return response()->json([
            'message' => 'Add new attribute successfully',
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['required', 'integer', 'exists:attribute,id'],
            'name' => ['required'],
            'value' => ['required', 'array'],
            'value.*' => ['string', 'distinct'],
            'parent_id' => ['required', 'integer', 'exists:category,id']
        ]);

        Attribute::find($validated['id'])->update([
            'name' => $validated['name'],
            'value' => $validated['value']
        ]);

        return response()->json([
            'message' => 'Update attribute successfully',
        ]);
    }

    public function delete(Attribute $attribute): JsonResponse
    {
        $attribute->delete();

        return response()->json([
            'message' => 'Delete attribute successfully',
        ]);
    }
}