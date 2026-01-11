<?php

namespace Database\Seeders;

use App\Models\Category;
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
    }
}
