<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('12345678'),
        ]);

        // category seed: untuk tema produk kesehatan
        $categories = [
            [
                'name' => 'Vitamins & Supplements',
                'slug' => 'vitamins-supplements',
                'short_description' => 'Boost your immunity and overall wellness',
            ],
            [
                'name' => 'Medical Devices',
                'slug' => 'medical-devices',
                'short_description' => 'Professional grade equipment for home use',
            ],
            [
                'name' => 'Personal Care',
                'slug' => 'personal-care',
                'short_description' => 'Hygiene and skincare products for everyone',
            ],
            [
                'name' => 'First Aid',
                'slug' => 'first-aid',
                'short_description' => 'Essential supplies for emergencies and injuries'
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        $products = [
            [
                'name' => 'Smart Health Monitor ketua',
                'slug' => 'smart-health-monitor',
                'image' => 'uploads/product-bp-monitor.png',
                'description' => 'Track your health with our smart health monitor',
                'price' => 1250000,
                'stock' => 2,
                'category_id' => Category::where('slug', 'medical-devices')->first()->id,
            ],
            [
                'name' => 'KN95 Protective Masks',
                'slug' => 'kn95-protective-masks',
                'image' => 'uploads/product-masks.png',
                'description' => 'Protect your respiratory system with our KN95 masks',
                'price' => 150000,
                'stock' => 5,
                'category_id' => Category::where('slug', 'personal-care')->first()->id,
            ],
            [
                'name' => 'Premium Omega-3',
                'slug' => 'premium-omega-3',
                'image' => 'uploads/product-omega3.png',
                'description' => 'Get healthy and strong with our premium omega-3 supplements',
                'price' => 450000,
                'stock' => 3,
                'category_id' => Category::where('slug', 'vitamins-supplements')->first()->id,
            ],
            [
                'name' => 'Advanced Thermometer',
                'slug' => 'advanced-thermometer',
                'image' => 'uploads/product-thermometer.png',
                'description' => 'Get accurate temperature readings with our advanced thermometer',
                'price' => 350000,
                'stock' => 8,
                'category_id' => Category::where('slug', 'first-aid')->first()->id,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
