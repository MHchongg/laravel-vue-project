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
}