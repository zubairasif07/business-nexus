import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardBody } from '../../components/ui/Card';

export const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const { resetPassword } = useAuth();
  const token = searchParams.get('token');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!token) {
      return;
    }
    
    if (password !== confirmPassword) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      await resetPassword(token, password);
      navigate('/login');
    } catch (error) {
      // Error is handled by the AuthContext
    } finally {
      setIsLoading(false);
    }
  };
  
  if (!token) {
    return (
      <div className="min-h-screen bg-secondary-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-grid">
        <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white">
              Invalid reset link
            </h2>
            <p className="mt-2 text-sm text-secondary-400">
              This password reset link is invalid or has expired.
            </p>
            <Button
              className="mt-4"
              onClick={() => navigate('/forgot-password')}
            >
              Request new reset link
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-secondary-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-grid">
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Lock className="mx-auto h-12 w-12 text-primary-400" />
        <h2 className="mt-6 text-3xl font-extrabold text-white">
          Reset your password
        </h2>
        <p className="mt-2 text-sm text-secondary-400 mb-6">
          Enter your new password below
        </p>
        
        <Card className="shadow-2xl border border-secondary-800 bg-secondary-900/90 backdrop-blur-sm text-left">
          <CardBody className="p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <Input
                label="New password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                startAdornment={<Lock size={18} />}
              />
              
              <Input
                label="Confirm new password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                fullWidth
                startAdornment={<Lock size={18} />}
                error={password !== confirmPassword ? 'Passwords do not match' : undefined}
              />
              
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
              >
                Reset password
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};