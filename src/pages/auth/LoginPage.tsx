import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Building2, CircleDollarSign, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardBody } from '../../components/ui/Card';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    try {
      await login(email, password, role);
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };
  
  const fillDemoCredentials = (userRole: UserRole) => {
    if (userRole === 'entrepreneur') {
      setEmail('sarah@techwave.io');
      setPassword('password123');
    } else {
      setEmail('michael@vcinnovate.com');
      setPassword('password123');
    }
    setRole(userRole);
  };
  
  return (
    <div className="min-h-screen bg-secondary-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-grid">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-950/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-950/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-500 rounded-2xl flex items-center justify-center shadow-lg glow-primary">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-secondary-200 bg-clip-text text-transparent mb-2">
            Welcome Back
          </h1>
          <p className="text-secondary-400 text-lg">
            Connect with entrepreneurs and investors
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Card className="shadow-2xl border border-secondary-800 bg-secondary-900/90 backdrop-blur-sm">
          <CardBody className="p-8">
            {/* Error Alert */}
            {error && (
              <div className="mb-6 bg-error-950/20 border-l-4 border-error-500 text-error-200 px-4 py-3 rounded-lg flex items-start animate-slide-in">
                <AlertCircle size={20} className="mr-3 mt-0.5 flex-shrink-0 text-error-400" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}
            
            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-secondary-200 mb-3">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className={`py-3 px-4 border-2 rounded-lg flex items-center justify-center transition-smooth font-semibold ${
                    role === 'entrepreneur'
                      ? 'border-primary-500 bg-primary-950/40 text-primary-400 shadow-md glow-primary'
                      : 'border-secondary-800 text-secondary-400 hover:border-secondary-700 bg-secondary-950/40 hover:text-secondary-200'
                  }`}
                  onClick={() => setRole('entrepreneur')}
                >
                  <Building2 size={18} className="mr-2" />
                  Entrepreneur
                </button>
                
                <button
                  type="button"
                  className={`py-3 px-4 border-2 rounded-lg flex items-center justify-center transition-smooth font-semibold ${
                    role === 'investor'
                      ? 'border-primary-500 bg-primary-950/40 text-primary-400 shadow-md glow-primary'
                      : 'border-secondary-800 text-secondary-400 hover:border-secondary-700 bg-secondary-950/40 hover:text-secondary-200'
                  }`}
                  onClick={() => setRole('investor')}
                >
                  <CircleDollarSign size={18} className="mr-2" />
                  Investor
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form className="space-y-5" onSubmit={handleSubmit}>
              <Input
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
                startAdornment={<User size={18} />}
              />
              
              <div>
                <div className="relative">
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    fullWidth
                    startAdornment={<Lock size={18} />}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-9 text-secondary-500 hover:text-secondary-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-primary-650 bg-secondary-950 border-2 border-secondary-800 rounded focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 transition-colors"
                  />
                  <span className="ml-2 text-sm font-medium text-secondary-400">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
              
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
                size="lg"
                leftIcon={<LogIn size={18} />}
              >
                Sign In
              </Button>
            </form>

            {/* Divider */}
            <div className="my-6 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-secondary-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-secondary-900 text-secondary-400 font-medium">Demo Accounts</span>
              </div>
            </div>

            {/* Demo buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <Button
                type="button"
                variant="soft"
                onClick={() => fillDemoCredentials('entrepreneur')}
                size="sm"
                leftIcon={<Building2 size={16} />}
              >
                Entrepreneur
              </Button>
              
              <Button
                type="button"
                variant="soft"
                onClick={() => fillDemoCredentials('investor')}
                size="sm"
                leftIcon={<CircleDollarSign size={16} />}
              >
                Investor
              </Button>
            </div>

            {/* Sign up link */}
            <div className="text-center">
              <p className="text-secondary-400 text-sm">
                Don't have an account?{' '}
                <Link to="/register" className="font-bold text-primary-400 hover:text-primary-300 transition-colors">
                  Sign up now
                </Link>
              </p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};