<?php

namespace App\Http\Controllers;

use App\Contracts\AttributeInterface;
use App\Models\Attribute;
use Illuminate\Http\Request;

class AttributeController extends Controller
{
    protected AttributeInterface $attributeService;

    public function __construct(AttributeInterface $attributeService)
    {
        $this->attributeService = $attributeService;
    }

    public function get(Request $request)
    {
        return $this->attributeService->get($request);
    }

    public function store(Request $request)
    {
        return $this->attributeService->store($request);
    }

    public function update(Request $request)
    {
        return $this->attributeService->update($request);
    }

    public function delete(Attribute $attribute)
    {
        return $this->attributeService->delete($attribute);
    }
}
