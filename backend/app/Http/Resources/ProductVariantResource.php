<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductVariantResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'sku' => $this->sku,
            'size' => $this->size,
            'color' => $this->color,
            'volume' => $this->volume,
            'cost_price' => $this->cost_price,
            'selling_price' => $this->selling_price,
            'moq' => $this->moq,
            'stock' => $this->stock,
        ];
    }
}
