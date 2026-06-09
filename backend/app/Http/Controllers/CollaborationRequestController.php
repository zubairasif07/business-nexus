<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CollaborationRequest;

class CollaborationRequestController extends Controller
{
    /**
     * Display a listing of collaboration requests.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        if ($user->role === 'entrepreneur') {
            $requests = CollaborationRequest::where('entrepreneurId', $user->id)
                ->with('investor')
                ->latest()
                ->get();
        } else {
            $requests = CollaborationRequest::where('investorId', $user->id)
                ->with('entrepreneur')
                ->latest()
                ->get();
        }

        return response()->json($requests);
    }

    /**
     * Store a newly created collaboration request.
     */
    public function store(Request $request)
    {
        $request->validate([
            'entrepreneurId' => 'required|exists:users,id',
            'message' => 'required|string',
        ]);

        $investor = $request->user();

        if ($investor->role !== 'investor') {
            return response()->json(['error' => 'Only investors can send collaboration requests.'], 403);
        }

        // Check if there is already a request between this investor and entrepreneur
        $exists = CollaborationRequest::where('investorId', $investor->id)
            ->where('entrepreneurId', $request->entrepreneurId)
            ->first();

        if ($exists) {
            return response()->json(['error' => 'A collaboration request already exists.'], 400);
        }

        $collabRequest = CollaborationRequest::create([
            'investorId' => $investor->id,
            'entrepreneurId' => $request->entrepreneurId,
            'message' => $request->message,
            'status' => 'pending',
        ]);

        return response()->json($collabRequest->load(['entrepreneur', 'investor']), 201);
    }

    /**
     * Update the specified collaboration request status.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|string|in:accepted,rejected',
        ]);

        $collabRequest = CollaborationRequest::findOrFail($id);
        $user = $request->user();

        // Only the entrepreneur can change status (accept/reject)
        if ($collabRequest->entrepreneurId !== $user->id) {
            return response()->json(['error' => 'Only the receiving entrepreneur can update the status.'], 403);
        }

        $collabRequest->status = $request->status;
        $collabRequest->save();

        return response()->json([
            'message' => 'Request updated successfully',
            'request' => $collabRequest->load(['entrepreneur', 'investor'])
        ]);
    }
}
