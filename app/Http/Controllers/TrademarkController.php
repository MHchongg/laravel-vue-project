<?php

namespace App\Http\Controllers;

use App\Contracts\TrademarkInterface;
use App\Models\Trademark;
use Illuminate\Http\Request;

class TrademarkController extends Controller
{
    protected TrademarkInterface $trademarkService;

    public function __construct(TrademarkInterface $trademarkService)
    {
        $this->trademarkService = $trademarkService;
    }

    public function get(Request $request)
    {
        return $this->trademarkService->get($request);
    }

    public function store(Request $request)
    {
        return $this->trademarkService->store($request);
    }

    public function update(Request $request)
    {
        return $this->trademarkService->update($request);
    }

    public function delete(Trademark $trademark)
    {
        return $this->trademarkService->delete($trademark);
    }
}
