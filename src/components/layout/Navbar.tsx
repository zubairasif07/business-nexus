import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, X, Bell, MessageCircle, LogOut, Building2, CircleDollarSign, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const dashboardRoute = user?.role === 'entrepreneur' 
    ? '/dashboard/entrepreneur' 
    : '/dashboard/investor';
  
  const profileRoute = user 
    ? `/profile/${user.role}/${user.id}` 
    : '/login';
  
  const navLinks = [
    {
      icon: user?.role === 'entrepreneur' ? <Building2 size={18} /> : <CircleDollarSign size={18} />,
      text: 'Dashboard',
      path: dashboardRoute,
    },
    {
      icon: <MessageCircle size={18} />,
      text: 'Messages',
      path: user ? '/messages' : '/login',
    },
    {
      icon: <Bell size={18} />,
      text: 'Notifications',
      path: user ? '/notifications' : '/login',
    },
  ];
  
  return (
    <nav className="bg-secondary-900 border-b border-secondary-800 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent">Nexus</span>
            </Link>
          </div>
          
          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1">
            {user ? (
              <>
                {navLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-lg transition-smooth"
                  >
                    <span className="mr-2">{link.icon}</span>
                    {link.text}
                  </Link>
                ))}
                
                <Link to="/settings" className="inline-flex items-center px-4 py-2 text-sm font-medium text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-lg transition-smooth">
                  <Settings size={18} className="mr-2" />
                  Settings
                </Link>
              </>
            ) : null}
          </div>

          {/* Right section */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {user ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-secondary-800">
                <button className="relative p-2 text-secondary-350 hover:bg-secondary-800 rounded-lg transition-smooth hover:text-white">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full"></span>
                </button>
                
                <Link to={profileRoute} className="flex items-center space-x-3 hover:bg-secondary-800 px-3 py-2 rounded-lg transition-smooth">
                  <Avatar
                    src={user.avatarUrl}
                    alt={user.name}
                    size="sm"
                    status={user.isOnline ? 'online' : 'offline'}
                  />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-secondary-400 capitalize">{user.role}</p>
                  </div>
                </Link>
                
                <Button 
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  leftIcon={<LogOut size={16} />}
                  className="text-secondary-300 hover:text-white hover:bg-secondary-800"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login">
                  <Button variant="outline" size="sm">Log in</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Sign up</Button>
                </Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-lg text-secondary-300 hover:bg-secondary-800 focus:outline-none transition-smooth"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-secondary-900 border-t border-secondary-800 animate-fade-in">
          <div className="px-4 pt-4 pb-4 space-y-3">
            {user ? (
              <>
                {/* User info */}
                <Link to={profileRoute} className="flex items-center space-x-3 px-4 py-3 bg-secondary-800/50 rounded-lg hover:bg-secondary-800 transition-smooth" onClick={() => setIsMenuOpen(false)}>
                  <Avatar
                    src={user.avatarUrl}
                    alt={user.name}
                    size="sm"
                    status={user.isOnline ? 'online' : 'offline'}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-secondary-400 capitalize">{user.role}</p>
                  </div>
                </Link>
                
                {/* Navigation links */}
                <div className="space-y-1 border-t border-secondary-800 pt-3">
                  {navLinks.map((link, index) => (
                    <Link
                      key={index}
                      to={link.path}
                      className="flex items-center px-4 py-3 text-sm font-medium text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-lg transition-smooth"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="mr-3">{link.icon}</span>
                      {link.text}
                    </Link>
                  ))}
                  
                  <Link
                    to="/settings"
                    className="flex items-center px-4 py-3 text-sm font-medium text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-lg transition-smooth"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Settings size={18} className="mr-3" />
                    Settings
                  </Link>
                </div>
                
                {/* Logout button */}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center px-4 py-3 text-sm font-medium text-error-400 hover:bg-error-950/30 rounded-lg transition-smooth border border-error-900/50"
                >
                  <LogOut size={18} className="mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-2 px-2">
                <Link 
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button variant="outline" size="sm" fullWidth>Log in</Button>
                </Link>
                <Link 
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Button size="sm" fullWidth>Sign up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};