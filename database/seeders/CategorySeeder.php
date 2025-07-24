<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // First level categories
        $firstLevelCategories = [
            'Electronics',
            'Fashion',
            'Home & Kitchen',
            'Sports & Outdoors',
            'Books',
            'Beauty & Health',
        ];

        foreach ($firstLevelCategories as $firstCategoryName) {
            $firstCategory = Category::create([
                'name' => $firstCategoryName,
                'parent_id' => null,
                'level' => 1,
            ]);

            // Second level categories
            switch ($firstCategoryName) {
                case 'Electronics':
                    $secondLevel = ['Computers', 'Mobile Phones', 'Cameras'];
                    break;
                case 'Fashion':
                    $secondLevel = ['Men', 'Women', 'Kids'];
                    break;
                case 'Home & Kitchen':
                    $secondLevel = ['Furniture', 'Appliances', 'Decor'];
                    break;
                case 'Sports & Outdoors':
                    $secondLevel = ['Fitness', 'Cycling', 'Camping'];
                    break;
                case 'Books':
                    $secondLevel = ['Fiction', 'Non-Fiction', 'Children'];
                    break;
                case 'Beauty & Health':
                    $secondLevel = ['Skincare', 'Haircare', 'Makeup'];
                    break;
                default:
                    $secondLevel = [];
            }

            foreach ($secondLevel as $secondCategoryName) {
                $secondCategory = Category::create([
                    'name' => $secondCategoryName,
                    'parent_id' => $firstCategory->id,
                    'level' => 2,
                ]);

                // Third level categories (examples)
                switch ($secondCategoryName) {
                    case 'Computers':
                        $thirdLevel = ['Laptops', 'Desktops', 'Accessories'];
                        break;
                    case 'Mobile Phones':
                        $thirdLevel = ['Smartphones', 'Feature Phones', 'Accessories'];
                        break;
                    case 'Cameras':
                        $thirdLevel = ['DSLR', 'Mirrorless', 'Action Cameras'];
                        break;
                    case 'Men':
                        $thirdLevel = ['Shirts', 'Pants', 'Shoes'];
                        break;
                    case 'Women':
                        $thirdLevel = ['Dresses', 'Tops', 'Shoes'];
                        break;
                    case 'Kids':
                        $thirdLevel = ['Toys', 'Clothing', 'Shoes'];
                        break;
                    case 'Furniture':
                        $thirdLevel = ['Beds', 'Sofas', 'Tables'];
                        break;
                    case 'Appliances':
                        $thirdLevel = ['Refrigerators', 'Ovens', 'Washing Machines'];
                        break;
                    case 'Decor':
                        $thirdLevel = ['Wall Art', 'Clocks', 'Lighting'];
                        break;
                    case 'Fitness':
                        $thirdLevel = ['Yoga Mats', 'Treadmills', 'Weights'];
                        break;
                    case 'Cycling':
                        $thirdLevel = ['Bicycles', 'Helmets', 'Accessories'];
                        break;
                    case 'Camping':
                        $thirdLevel = ['Tents', 'Sleeping Bags', 'Stoves'];
                        break;
                    case 'Fiction':
                        $thirdLevel = ['Fantasy', 'Mystery', 'Romance'];
                        break;
                    case 'Non-Fiction':
                        $thirdLevel = ['Biographies', 'Self-Help', 'Science'];
                        break;
                    case 'Children':
                        $thirdLevel = ['Picture Books', 'Early Readers', 'Young Adult'];
                        break;
                    case 'Skincare':
                        $thirdLevel = ['Moisturizers', 'Cleansers', 'Sunscreen'];
                        break;
                    case 'Haircare':
                        $thirdLevel = ['Shampoo', 'Conditioner', 'Styling'];
                        break;
                    case 'Makeup':
                        $thirdLevel = ['Foundation', 'Lipstick', 'Mascara'];
                        break;
                    default:
                        $thirdLevel = [];
                }

                foreach ($thirdLevel as $thirdCategoryName) {
                    Category::create([
                        'name' => $thirdCategoryName,
                        'parent_id' => $secondCategory->id,
                        'level' => 3,
                    ]);
                }
            }
        }
    }
}
