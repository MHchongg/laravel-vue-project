<?php

namespace App\Http\Controllers;

use App\Contracts\CategoryInterface;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    protected CategoryInterface $categoryService;

    public function __construct(CategoryInterface $categoryService)
    {
        $this->categoryService = $categoryService;
    }

    public function get(Request $request)
    {
        return $this->categoryService->get($request);
    }
}
