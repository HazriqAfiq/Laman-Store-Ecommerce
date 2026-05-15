<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $fillable = [
        'product_id', 'sku', 'size', 'color', 'volume', 'cost_price', 'selling_price', 'moq', 'stock'
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
