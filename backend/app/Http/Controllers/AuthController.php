<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new user (Entrepreneur or Investor).
     */
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|string|in:entrepreneur,investor',
        ]);

        $userFields = [
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'avatarUrl' => $request->role === 'entrepreneur' 
                ? 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg' 
                : 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
            'bio' => 'New user bio.',
            'isOnline' => true,
        ];

        // Default role-specific details
        if ($request->role === 'entrepreneur') {
            $userFields['startupName'] = $request->startupName ?? 'My New Startup';
            $userFields['pitchSummary'] = 'Enter your pitch here.';
            $userFields['fundingNeeded'] = '$100K';
            $userFields['industry'] = 'General';
            $userFields['location'] = 'Remote';
            $userFields['foundedYear'] = date('Y');
            $userFields['teamSize'] = 1;
        } else {
            $userFields['investmentInterests'] = ['SaaS', 'General'];
            $userFields['investmentStage'] = ['Seed'];
            $userFields['portfolioCompanies'] = [];
            $userFields['totalInvestments'] = 0;
            $userFields['minimumInvestment'] = '$10K';
            $userFields['maximumInvestment'] = '$100K';
        }

        $user = User::create($userFields);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ], 201);
    }

    /**
     * Login user.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email',
            'password' => 'required|string',
            'role' => 'required|string|in:entrepreneur,investor',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        if ($user->role !== $request->role) {
            throw ValidationException::withMessages([
                'role' => ["You are registered as a " . $user->role . ", not an " . $request->role . "."],
            ]);
        }

        $user->isOnline = true;
        $user->save();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    /**
     * Logout user.
     */
    public function logout(Request $request)
    {
        $user = $request->user();
        if ($user) {
            $user->isOnline = false;
            $user->save();
            $user->tokens()->delete();
        }

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    }

    /**
     * Get the authenticated user.
     */
    public function me(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Update user profile.
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $user->update($request->only([
            'name', 'bio', 'avatarUrl',
            // Entrepreneur fields
            'startupName', 'pitchSummary', 'fundingNeeded', 'industry', 'location', 'foundedYear', 'teamSize',
            // Investor fields
            'investmentInterests', 'investmentStage', 'portfolioCompanies', 'totalInvestments', 'minimumInvestment', 'maximumInvestment'
        ]));

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }
}
