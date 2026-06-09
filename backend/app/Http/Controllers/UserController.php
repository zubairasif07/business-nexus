<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    /**
     * Get list of match partners by role.
     */
    public function index(Request $request)
    {
        $currentUser = $request->user();

        // If user is entrepreneur, show investors. If investor, show entrepreneurs.
        $targetRole = $currentUser->role === 'entrepreneur' ? 'investor' : 'entrepreneur';

        $users = User::where('role', $targetRole)->get();

        return response()->json($users);
    }

    /**
     * Get details of a single user.
     */
    public function show(Request $request, $id)
    {
        $user = User::findOrFail($id);

        return response()->json($user);
    }
}
