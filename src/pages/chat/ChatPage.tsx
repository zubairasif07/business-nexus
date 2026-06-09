import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send, Phone, Video, Info, Smile, MessageCircle } from 'lucide-react';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ChatMessage } from '../../components/chat/ChatMessage';
import { ChatUserList } from '../../components/chat/ChatUserList';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Message, User } from '../../types';

export const ChatPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState<any[]>([]);
  const [chatPartner, setChatPartner] = useState<User | null>(null);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  
  // Load conversation partners list
  const loadConversations = async () => {
    try {
      const response = await api.get('/conversations');
      setConversations(response.data);
    } catch (err) {
      console.error('Error loading conversations', err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      loadConversations();
    }
  }, [currentUser, userId]);
  
  // Load chat partner details
  useEffect(() => {
    const fetchPartner = async () => {
      if (userId) {
        try {
          const response = await api.get(`/users/${userId}`);
          setChatPartner(response.data);
        } catch (err) {
          console.error('Error loading chat partner profile', err);
        }
      } else {
        setChatPartner(null);
      }
    };
    fetchPartner();
  }, [userId]);

  // Load message history
  useEffect(() => {
    const loadMessages = async () => {
      if (currentUser && userId) {
        try {
          const response = await api.get(`/messages/${userId}`);
          setMessages(response.data);
        } catch (err) {
          console.error('Error loading messages', err);
        }
      } else {
        setMessages([]);
      }
    };

    loadMessages();

    // Setup polling for new messages every 3 seconds
    const interval = setInterval(() => {
      if (currentUser && userId) {
        api.get(`/messages/${userId}`).then(res => {
          setMessages(res.data);
        }).catch(err => console.error(err));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [currentUser, userId]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !currentUser || !userId) return;
    
    try {
      const response = await api.post('/messages', {
        receiverId: userId,
        content: newMessage
      });
      
      setMessages(prev => [...prev, response.data]);
      setNewMessage('');
      loadConversations();
    } catch (err) {
      console.error('Error sending message', err);
    }
  };
  
  if (!currentUser) return null;
  
  return (
    <div className="flex h-[calc(100vh-4rem)] bg-secondary-900 border border-secondary-800 rounded-lg overflow-hidden animate-fade-in">
      {/* Conversations sidebar */}
      <div className="hidden md:block w-1/3 lg:w-1/4 border-r border-secondary-800">
        <ChatUserList conversations={conversations} />
      </div>
      
      {/* Main chat area */}
      <div className="flex-1 flex flex-col bg-secondary-950">
        {/* Chat header */}
        {chatPartner ? (
          <>
            <div className="border-b border-secondary-800 p-4 bg-secondary-900 flex justify-between items-center">
              <div className="flex items-center">
                <Avatar
                  src={chatPartner.avatarUrl}
                  alt={chatPartner.name}
                  size="md"
                  status={chatPartner.isOnline ? 'online' : 'offline'}
                  className="mr-3"
                />
                
                <div>
                  <h2 className="text-lg font-medium text-white">{chatPartner.name}</h2>
                  <p className="text-sm text-secondary-400">
                    {chatPartner.isOnline ? 'Online' : 'Last seen recently'}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full p-2 text-secondary-300 hover:text-white"
                  aria-label="Voice call"
                >
                  <Phone size={18} />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full p-2 text-secondary-300 hover:text-white"
                  aria-label="Video call"
                >
                  <Video size={18} />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full p-2 text-secondary-300 hover:text-white"
                  aria-label="Info"
                >
                  <Info size={18} />
                </Button>
              </div>
            </div>
            
            {/* Messages container */}
            <div className="flex-1 p-4 overflow-y-auto bg-secondary-950/40">
              {messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map(message => (
                    <ChatMessage
                      key={message.id}
                      message={message}
                      isCurrentUser={message.senderId == currentUser.id}
                    />
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center">
                  <div className="bg-secondary-900 border border-secondary-800 p-4 rounded-full mb-4">
                    <MessageCircle size={32} className="text-secondary-400" />
                  </div>
                  <h3 className="text-lg font-medium text-white">No messages yet</h3>
                  <p className="text-secondary-400 mt-1">Send a message to start the conversation</p>
                </div>
              )}
            </div>
            
            {/* Message input */}
            <div className="border-t border-secondary-800 p-4 bg-secondary-900">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="rounded-full p-2 text-secondary-300 hover:text-white"
                  aria-label="Add emoji"
                >
                  <Smile size={20} />
                </Button>
                
                <Input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  fullWidth
                  className="flex-1 bg-secondary-950 border-secondary-800 text-white focus:border-primary-500"
                />
                
                <Button
                  type="submit"
                  size="sm"
                  disabled={!newMessage.trim()}
                  className="rounded-full p-2 w-10 h-10 flex items-center justify-center bg-primary-600 hover:bg-primary-500 text-white"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-4">
            <div className="bg-secondary-900 border border-secondary-800 p-6 rounded-full mb-4">
              <MessageCircle size={48} className="text-primary-400" />
            </div>
            <h2 className="text-xl font-medium text-white">Select a conversation</h2>
            <p className="text-secondary-400 mt-2 text-center">
              Choose a contact from the list to start chatting
            </p>
          </div>
        )}
      </div>
    </div>
  );
};