<?php

namespace App\Services;


use App\Contracts\TrademarkInterface;
use App\Models\Trademark;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TrademarkService implements TrademarkInterface
{
    public function get(Request $request): JsonResponse
    {
        $limit = (int) $request->query('limit', 3);

        $trademark = Trademark::orderBy('id')->paginate($limit, ['*'], 'page');

        return response()->json([
            'message' => 'Get trademark successfully',
            'data' => [
                'records' => $trademark->items(),
                'total' => $trademark->total(),
            ]
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required'],
            'logo' => ['nullable', 'url']
        ]);

        Trademark::create([
            'name' => $validated['name'],
            'logo' => $validated['logo']
        ]);

        return response()->json([
            'message' => 'Add a new trademark successfully',
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['required', 'integer', 'exists:trademark,id'],
            'name' => ['required'],
            'logo' => ['nullable', 'url']
        ]);

        Trademark::find($validated['id'])->update($validated);

        return response()->json([
            'message' => 'Update a trademark successfully',
        ]);
    }

    public function delete(Trademark $trademark): JsonResponse
    {
        $trademark->delete();

        return response()->json([
            'message' => 'Delete trademark successfully'
        ]);
    }
}