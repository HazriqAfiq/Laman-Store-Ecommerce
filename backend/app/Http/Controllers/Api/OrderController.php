<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Order;
use App\Models\Cart;
use App\Models\InventoryLog;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('items.variant.product')
            ->where('user_id', auth()->id())
            ->latest()
            ->paginate(10);

        return response()->json($orders);
    }

    public function checkout(Request $request)
    {
        $request->validate([
            'payment_method' => 'required|string',
            'shipping_address' => 'required|string',
        ]);

        $user = auth()->user();
        $cart = Cart::with('items.variant')->where('user_id', $user->id)->first();

        if (!$cart || $cart->items->isEmpty()) {
            return response()->json(['message' => 'Cart is empty'], 422);
        }

        return DB::transaction(function () use ($request, $user, $cart) {
            $totalAmount = 0;
            $orderItems = [];

            foreach ($cart->items as $cartItem) {
                $variant = $cartItem->variant;

                if ($variant->stock < $cartItem->quantity) {
                    throw new \Exception("Product {$variant->sku} is out of stock");
                }

                $subtotal = $variant->selling_price * $cartItem->quantity;
                $totalAmount += $subtotal;

                $orderItems[] = [
                    'product_variant_id' => $variant->id,
                    'quantity' => $cartItem->quantity,
                    'unit_price' => $variant->selling_price,
                    'subtotal' => $subtotal,
                ];

                // Deduct stock
                $variant->decrement('stock', $cartItem->quantity);

                // Log inventory
                InventoryLog::create([
                    'product_variant_id' => $variant->id,
                    'user_id' => $user->id,
                    'change' => -$cartItem->quantity,
                    'type' => 'sale',
                    'note' => "Order checkout"
                ]);
            }

            $order = Order::create([
                'user_id' => $user->id,
                'order_number' => 'ORD-' . strtoupper(Str::random(10)),
                'status' => 'pending',
                'total_amount' => $totalAmount,
                'payment_status' => 'unpaid',
                'payment_method' => $request->payment_method,
                'shipping_address' => $request->shipping_address,
            ]);

            $order->items()->createMany($orderItems);

            // Clear cart
            $cart->items()->delete();

            return response()->json([
                'message' => 'Order placed successfully',
                'order' => $order->load('items')
            ]);
        });
    }

    public function show(Order $order)
    {
        $this->authorize('view', $order);
        return response()->json($order->load('items.variant.product'));
    }
}
