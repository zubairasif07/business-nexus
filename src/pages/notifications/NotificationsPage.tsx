import React from 'react';
import { Bell, MessageCircle, UserPlus, Zap, CheckCircle2, Trash2 } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

const notifications = [
  {
    id: 1,
    type: 'message',
    user: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'
    },
    content: 'sent you a message about your startup',
    time: '5 minutes ago',
    unread: true
  },
  {
    id: 2,
    type: 'connection',
    user: {
      name: 'Michael Rodriguez',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    content: 'accepted your connection request',
    time: '2 hours ago',
    unread: true
  },
  {
    id: 3,
    type: 'investment',
    user: {
      name: 'Jennifer Lee',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    content: 'showed interest in investing in your startup',
    time: '1 day ago',
    unread: false
  }
];

export const NotificationsPage: React.FC = () => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'message':
        return <MessageCircle size={18} className="text-primary-600" />;
      case 'connection':
        return <UserPlus size={18} className="text-accent-600" />;
      case 'investment':
        return <Zap size={18} className="text-warning-600" />;
      default:
        return <Bell size={18} className="text-secondary-600" />;
    }
  };
  
  const unreadCount = notifications.filter(n => n.unread).length;
  
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-secondary-900">Notifications</h1>
          <p className="text-secondary-600 text-lg mt-2">Stay updated with your network activity</p>
        </div>
        
        {unreadCount > 0 && (
          <Button variant="soft" size="md">
            <CheckCircle2 size={18} className="mr-2" />
            Mark all as read
          </Button>
        )}
      </div>

      {/* Unread count badge */}
      {unreadCount > 0 && (
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 border-l-4 border-primary-500 px-6 py-4 rounded-lg">
          <p className="text-sm font-semibold text-secondary-900">
            You have <span className="text-primary-600">{unreadCount}</span> unread notification{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
      )}
      
      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <div key={notification.id} className="animate-slide-in" style={{ animationDelay: `${index * 50}ms` }}>
              <Card 
                hoverable
                variant={notification.unread ? 'subtle' : 'default'}
                className={`border-l-4 ${
                  notification.unread 
                    ? 'border-l-primary-500 bg-primary-50' 
                    : 'border-l-slate-300'
                }`}
              >
                <CardBody className="flex items-start gap-4 p-5">
                  {/* Avatar */}
                  <Avatar
                    src={notification.user.avatar}
                    alt={notification.user.name}
                    size="md"
                    className="flex-shrink-0"
                  />
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-secondary-900">
                        {notification.user.name}
                      </span>
                      {notification.unread && (
                        <div className="w-2 h-2 rounded-full bg-primary-600"></div>
                      )}
                    </div>
                    
                    <p className="text-secondary-700 mb-3">
                      {notification.content}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-xs text-secondary-500">
                        {getNotificationIcon(notification.type)}
                        <span>{notification.time}</span>
                      </div>
                      <button className="text-secondary-500 hover:text-error-600 transition-colors p-1 hover:bg-error-50 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          ))
        ) : (
          <Card className="text-center">
            <CardBody className="py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-50 mb-4">
                <Bell size={32} className="text-primary-400" />
              </div>
              <p className="text-secondary-700 font-semibold mb-2">All caught up!</p>
              <p className="text-sm text-secondary-500">You have no new notifications</p>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
};