<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create test users
        $users = User::factory(5)->create([
            'password' => bcrypt('password')
        ]);

        // Create a specific test user
        $testUser = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => bcrypt('password')
            ]
        );

        // Create tasks assigned to the test user
        \App\Models\Task::factory(10)->create([
            'assignee_id' => $testUser->id,
            'creator_id' => $users->random()->id
        ]);

        // Create some tasks created by the test user
        \App\Models\Task::factory(5)->create([
            'creator_id' => $testUser->id,
            'assignee_id' => $users->random()->id
        ]);
    }
}
