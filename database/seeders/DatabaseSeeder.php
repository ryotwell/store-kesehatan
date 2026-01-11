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
                'name' => 'Obat-obatan',
                'slug' => 'obat-obatan',
            ],
            [
                'name' => 'Alat kesehatan',
                'slug' => 'alat-kesehatan',
            ],
            [
                'name' => 'Alat kebersihan',
                'slug' => 'alat-kebersihan',
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
