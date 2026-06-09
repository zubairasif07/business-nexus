<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Message;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class MessageController extends Controller
{
    /**
     * Get unique conversation partners with their last messages for the current user.
     */
    public function getConversations(Request $request)
    {
        $userId = $request->user()->id;

        // Get unique users that the current user has exchanged messages with
        $messages = Message::where('senderId', $userId)
            ->orWhere('receiverId', $userId)
            ->latest()
            ->get();

        $partners = [];
        $conversations = [];

        foreach ($messages as $message) {
            $partnerId = $message->senderId == $userId ? $message->receiverId : $message->senderId;
            
            if (in_array($partnerId, $partners)) {
                continue;
            }

            $partners[] = $partnerId;
            $partnerUser = User::find($partnerId);

            if ($partnerUser) {
                $conversations[] = [
                    'id' => 'conv-' . $userId . '-' . $partnerId,
                    'participants' => [$userId, $partnerId],
                    'partner' => $partnerUser,
                    'lastMessage' => $message,
                    'updatedAt' => $message->created_at->toISOString(),
                ];
            }
        }

        return response()->json($conversations);
    }

    /**
     * Get messages history between current user and target user.
     */
    public function getMessagesWith(Request $request, $partnerId)
    {
        $userId = $request->user()->id;

        // Mark incoming messages as read
        Message::where('senderId', $partnerId)
            ->where('receiverId', $userId)
            ->where('isRead', false)
            ->update(['isRead' => true]);

        $messages = Message::where(function($query) use ($userId, $partnerId) {
            $query->where('senderId', $userId)
                  ->where('receiverId', $partnerId);
        })->orWhere(function($query) use ($userId, $partnerId) {
            $query->where('senderId', $partnerId)
                  ->where('receiverId', $userId);
        })
        ->oldest()
        ->get();

        return response()->json($messages);
    }

    /**
     * Store and send a new message.
     */
    public function store(Request $request)
    {
        $request->validate([
            'receiverId' => 'required|exists:users,id',
            'content' => 'required|string',
        ]);

        $sender = $request->user();

        $message = Message::create([
            'senderId' => $sender->id,
            'receiverId' => $request->receiverId,
            'content' => $request->content,
            'isRead' => false,
        ]);

        return response()->json($message, 201);
    }
}
