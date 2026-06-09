import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getConversationsForUser } from '../../data/messages';
import { ChatUserList } from '../../components/chat/ChatUserList';
import { MessageCircle } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';

export const MessagesPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  if (!user) return null;
  
  const conversations = getConversationsForUser(user.id);
  
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h1 className="text-4xl font-bold text-secondary-900">Messages</h1>
        <p className="text-secondary-600 text-lg mt-2">Manage your conversations with investors and entrepreneurs</p>
      </div>

      <div className="h-[calc(100vh-14rem)] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {conversations.length > 0 ? (
          <ChatUserList conversations={conversations} />
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-8">
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-6 rounded-full mb-4 shadow-sm">
              <MessageCircle size={40} className="text-primary-400" />
            </div>
            <h2 className="text-2xl font-bold text-secondary-900">No conversations yet</h2>
            <p className="text-secondary-600 text-center mt-2 max-w-md">
              Start connecting with entrepreneurs and investors to begin conversations and explore opportunities
            </p>
          </div>
        )}
      </div>
    </div>
  );
};