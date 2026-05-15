<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\ProductVariant;
use App\Models\InventoryLog;
use Illuminate\Support\Facades\DB;

class InventoryController extends Controller
{
    public function adjust(Request $request)
    {
        $request->validate([
            'product_variant_id' => 'required|exists:product_variants,id',
            'change' => 'required|integer',
            'type' => 'required|in:in,out,adjustment',
            'note' => 'nullable|string'
        ]);

        return DB::transaction(function () use ($request) {
            $variant = ProductVariant::lockForUpdate()->findOrFail($request->product_variant_id);
            
            $variant->stock += $request->change;
            $variant->save();

            $log = InventoryLog::create([
                'product_variant_id' => $variant->id,
                'user_id' => auth()->id(),
                'change' => $request->change,
                'type' => $request->type,
                'note' => $request->note
            ]);

            return response()->json([
                'message' => 'Stock adjusted successfully',
                'current_stock' => $variant->stock,
                'log' => $log
            ]);
        });
    }

    public function history(Request $request)
    {
        $logs = InventoryLog::with(['variant.product', 'user'])
            ->latest()
            ->paginate(20);

        return response()->json($logs);
    }

    public function lowStock()
    {
        $variants = ProductVariant::with('product')
            ->whereRaw('stock <= 5') // Alert threshold
            ->get();

        return response()->json($variants);
    }
}
