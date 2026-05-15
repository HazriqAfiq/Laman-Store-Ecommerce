<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;

class CartController extends Controller
{
    public function index()
    {
        $cart = Cart::with('items.variant.product')->firstOrCreate(['user_id' => auth()->id()]);
        return response()->json($cart);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_variant_id' => 'required|exists:product_variants,id',
            'quantity' => 'required|integer|min:1'
        ]);

        $variant = ProductVariant::findOrFail($request->product_variant_id);
        $user = auth()->user();

        // Check MOQ for resellers
        if ($user->hasRole('reseller') && $request->quantity < $variant->moq) {
            return response()->json([
                'message' => "Minimum order quantity for this product is {$variant->moq}"
            ], 422);
        }

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);
        
        $item = $cart->items()->where('product_variant_id', $variant->id)->first();

        if ($item) {
            $item->increment('quantity', $request->quantity);
        } else {
            $cart->items()->create([
                'product_variant_id' => $variant->id,
                'quantity' => $request->quantity
            ]);
        }

        return response()->json(['message' => 'Item added to cart']);
    }

    public function update(Request $request, CartItem $item)
    {
        $request->validate(['quantity' => 'required|integer|min:1']);
        
        $user = auth()->user();
        $variant = $item->variant;

        if ($user->hasRole('reseller') && $request->quantity < $variant->moq) {
            return response()->json([
                'message' => "Minimum order quantity for this product is {$variant->moq}"
            ], 422);
        }

        $item->update(['quantity' => $request->quantity]);

        return response()->json(['message' => 'Cart updated']);
    }

    public function remove(CartItem $item)
    {
        $item->delete();
        return response()->json(['message' => 'Item removed from cart']);
    }

    public function clear()
    {
        $cart = Cart::where('user_id', auth()->id())->first();
        if ($cart) {
            $cart->items()->delete();
        }
        return response()->json(['message' => 'Cart cleared']);
    }
}
