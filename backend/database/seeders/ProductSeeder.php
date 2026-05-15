<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Perfume', 'slug' => 'perfume'],
            ['name' => 'Shirts', 'slug' => 'shirts'],
            ['name' => 'Pants', 'slug' => 'pants'],
            ['name' => 'Shoes', 'slug' => 'shoes'],
        ];

        foreach ($categories as $catData) {
            $category = Category::create($catData);

            // Create 3 products per category
            for ($i = 1; $i <= 3; $i++) {
                $product = Product::create([
                    'category_id' => $category->id,
                    'name' => "{$category->name} Premium $i",
                    'slug' => Str::slug("{$category->name} Premium $i"),
                    'description' => "This is a premium {$category->name} product designed for the modern soul.",
                    'status' => 'published',
                    'weight' => 0.5,
                ]);

                // Create 2 variants per product
                ProductVariant::create([
                    'product_id' => $product->id,
                    'sku' => strtoupper(substr($category->name, 0, 3)) . "-$i-V1",
                    'selling_price' => rand(50, 150),
                    'stock' => rand(10, 50),
                    'moq' => 1,
                ]);

                ProductVariant::create([
                    'product_id' => $product->id,
                    'sku' => strtoupper(substr($category->name, 0, 3)) . "-$i-V2",
                    'selling_price' => rand(160, 300),
                    'stock' => rand(5, 20),
                    'moq' => 5, // Reseller MOQ
                ]);
            }
        }
    }
}
