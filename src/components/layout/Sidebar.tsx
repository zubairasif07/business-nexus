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
        `flex items-center px-4 py-3 rounded-xl transition-smooth relative group ${
          isActive 
            ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30 shadow-sm glow-primary' 
            : 'text-secondary-400 hover:bg-secondary-800/60 hover:text-secondary-100 border border-transparent'
        }`
      }
    >
      <span className="mr-3 flex-shrink-0">{icon}</span>
      <span className="text-sm font-semibold flex-1">{text}</span>
      {badge && (
        <span className="ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-bold bg-error-500 text-white">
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
    <div className="w-72 bg-secondary-900 h-full border-r border-secondary-800 hidden lg:flex lg:flex-col">
      {/* User Profile Section */}
      <div className="p-5 border-b border-secondary-800">
        <div className="flex items-center space-x-3">
          <Avatar
            src={user.avatarUrl}
            alt={user.name}
            size="md"
            status={user.isOnline ? 'online' : 'offline'}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">{user.name}</p>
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
        <div className="mt-8 pt-6 border-t border-secondary-800">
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
      <div className="p-4 border-t border-secondary-800">
        <div className="rounded-xl p-4 bg-gradient-to-br from-primary-900/50 to-accent-900/50 border border-primary-700/40">
          <div className="flex items-start gap-2">
            <Zap size={18} className="text-primary-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-white mb-1">Upgrade Plan</p>
              <p className="text-xs text-secondary-400 mb-2">Get premium features and priority support</p>
              <button className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors">
                Learn more →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};