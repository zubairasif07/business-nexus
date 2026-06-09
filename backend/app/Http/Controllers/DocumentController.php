<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Document;

class DocumentController extends Controller
{
    /**
     * List user documents and shared documents.
     */
    public function index(Request $request)
    {
        $user = $request->user();

        // Retrieve owned documents
        $owned = Document::where('ownerId', $user->id)->get();

        // Retrieve shared documents (if from other users and shared is true)
        $shared = Document::where('ownerId', '!=', $user->id)
            ->where('shared', true)
            ->with('owner')
            ->get();

        return response()->json([
            'owned' => $owned,
            'shared' => $shared,
        ]);
    }

    /**
     * Store a new document reference.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|string',
            'size' => 'required|string',
            'shared' => 'boolean',
        ]);

        $user = $request->user();

        $document = Document::create([
            'ownerId' => $user->id,
            'name' => $request->name,
            'type' => $request->type,
            'size' => $request->size,
            'shared' => $request->shared ?? false,
            'url' => '#', // Mock url or can be uploaded storage path
        ]);

        return response()->json($document, 201);
    }

    /**
     * Toggle the document shared status.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'shared' => 'required|boolean',
        ]);

        $document = Document::findOrFail($id);
        $user = $request->user();

        if ($document->ownerId !== $user->id) {
            return response()->json(['error' => 'You do not own this document.'], 403);
        }

        $document->shared = $request->shared;
        $document->save();

        return response()->json([
            'message' => 'Document updated successfully',
            'document' => $document
        ]);
    }

    /**
     * Delete document reference.
     */
    public function destroy(Request $request, $id)
    {
        $document = Document::findOrFail($id);
        $user = $request->user();

        if ($document->ownerId !== $user->id) {
            return response()->json(['error' => 'You do not own this document.'], 403);
        }

        $document->delete();

        return response()->json([
            'message' => 'Document deleted successfully'
        ]);
    }
}
