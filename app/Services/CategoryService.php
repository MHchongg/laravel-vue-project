<?php

namespace App\Services;

use App\Contracts\CategoryInterface;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class CategoryService implements CategoryInterface
{
    public function get(Request $request): JsonResponse
    {
        $category = [];
        $level = 1;

        if ($id = $request->query('c2ID')) {
            $category = Category::find($id)->children()->get();
            $level = 3;
        }
        elseif ($id = $request->query('c1ID')) {
            $category = Category::find($id)->children()->get();
            $level = 2;
        }
        else {
            $category = Category::whereNull('parent_id')->get();
        }

        return response()->json([
            'message' => 'Get category successfully',
            'data' => [
                'category' => $category,
                'level' => $level,
            ]
        ]);
    }
}