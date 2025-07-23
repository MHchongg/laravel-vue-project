<?php

namespace Database\Seeders;

use Faker\Factory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TrademarkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Factory::create();

        $data = [];

        for ($i = 0; $i < 100; $i++) {
            $data[] = [
                'name' => ucfirst($faker->unique()->company()),
                'logo' => $faker->imageUrl(200, 200, 'business', true, 'logo'),
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        DB::table('trademark')->insert($data);
    }
}
