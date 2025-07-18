<?php

namespace App\Traits;

use App\Models\User;

trait TokenTrait
{
    /**
     * Generate a new personal access token for the given user.
     * 
     * @param \App\Models\User $user
     * @return string
     */
    public function generateAccessToken(User $user): string
    {
        $TOKEN_LIFETIME = config('sanctum.expiration');
        $expiresAt = now()->addMinutes($TOKEN_LIFETIME);
        $token = $user->createToken('api', ['*'], $expiresAt)->plainTextToken;

        return $token;
    }
}
