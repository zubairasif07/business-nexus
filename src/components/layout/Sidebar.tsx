import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, Building2, CircleDollarSign, Users, MessageCircle, 
  Bell, FileText, Settings, HelpCircle, Zap
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  text: string;
  badge?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, text, badge }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `flex items-center px-4 py-3 rounded-lg transition-smooth relative group ${
          isActive 
            ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 shadow-sm' 
            : 'text-secondary-700 hover:bg-slate-100 hover:text-secondary-900'
        }`
      }
    >
      <span className="mr-3 flex-shrink-0">{icon}</span>
      <span className="text-sm font-semibold flex-1">{text}</span>
      {badge && (
        <span className="ml-2 inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-error-500 text-white">
          {badge}
        </span>
      )}
    </NavLink>
  );
};

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  
  if (!user) return null;
  
  const entrepreneurItems = [
    { to: '/dashboard/entrepreneur', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/entrepreneur/' + user.id, icon: <Building2 size={20} />, text: 'My Startup' },
    { to: '/investors', icon: <CircleDollarSign size={20} />, text: 'Find Investors' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications', badge: 3 },
    { to: '/documents', icon: <FileText size={20} />, text: 'Documents' },
  ];
  
  const investorItems = [
    { to: '/dashboard/investor', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/investor/' + user.id, icon: <CircleDollarSign size={20} />, text: 'My Portfolio' },
    { to: '/entrepreneurs', icon: <Users size={20} />, text: 'Find Startups' },
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications', badge: 2 },
    { to: '/deals', icon: <Zap size={20} />, text: 'Deals' },
  ];
  
  const sidebarItems = user.role === 'entrepreneur' ? entrepreneurItems : investorItems;
  
  const commonItems = [
    { to: '/settings', icon: <Settings size={20} />, text: 'Settings' },
    { to: '/help', icon: <HelpCircle size={20} />, text: 'Help & Support' },
  ];
  
  return (
    <div className="w-72 bg-gradient-to-b from-white to-slate-50 h-full border-r border-slate-200 hidden lg:flex lg:flex-col">
      {/* User Profile Section */}
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <Avatar
            src={user.avatarUrl}
            alt={user.name}
            size="md"
            status={user.isOnline ? 'online' : 'offline'}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-secondary-900 truncate">{user.name}</p>
            <p className="text-xs text-secondary-500 capitalize">{user.role}</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto py-5 px-3">
        <div className="space-y-1">
          {sidebarItems.map((item, index) => (
            <SidebarItem
              key={index}
              to={item.to}
              icon={item.icon}
              text={item.text}
              badge={item.badge}
            />
          ))}
        </div>
        
        {/* Settings Section */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <h3 className="px-4 text-xs font-bold text-secondary-600 uppercase tracking-wider mb-3">
            Other
          </h3>
          <div className="space-y-1">
            {commonItems.map((item, index) => (
              <SidebarItem
                key={index}
                to={item.to}
                icon={item.icon}
                text={item.text}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer Section */}
      <div className="p-4 border-t border-slate-200 bg-gradient-to-r from-primary-50 to-accent-50">
        <div className="rounded-xl p-4 bg-white border-2 border-primary-200">
          <div className="flex items-start gap-2">
            <Zap size={18} className="text-primary-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-secondary-900 mb-1">Upgrade Plan</p>
              <p className="text-xs text-secondary-600 mb-2">Get premium features and priority support</p>
              <button className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors">
                Learn more →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};