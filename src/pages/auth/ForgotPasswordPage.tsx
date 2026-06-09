import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardBody } from '../../components/ui/Card';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const { forgotPassword } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await forgotPassword(email);
      setIsSubmitted(true);
    } catch (error) {
      // Error is handled by the AuthContext
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-secondary-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-grid">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-950/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
          <div className="text-center">
            <Mail className="mx-auto h-12 w-12 text-primary-400" />
            <h2 className="mt-6 text-3xl font-extrabold text-white">
              Check your email
            </h2>
            <p className="mt-2 text-sm text-secondary-400">
              We've sent password reset instructions to {email}
            </p>
          </div>
          
          <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
            <Card className="shadow-2xl border border-secondary-800 bg-secondary-900/90 backdrop-blur-sm">
              <CardBody className="p-8">
                <div className="space-y-4">
                  <p className="text-sm text-secondary-400">
                    Didn't receive the email? Check your spam folder or try again.
                  </p>
                  
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setIsSubmitted(false)}
                  >
                    Try again
                  </Button>
                  
                  <Link to="/login" className="block">
                    <Button
                      variant="ghost"
                      fullWidth
                      leftIcon={<ArrowLeft size={18} />}
                    >
                      Back to login
                    </Button>
                  </Link>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-secondary-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden bg-grid">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-950/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="text-center">
          <Mail className="mx-auto h-12 w-12 text-primary-400" />
          <h2 className="mt-6 text-3xl font-extrabold text-white">
            Forgot your password?
          </h2>
          <p className="mt-2 text-sm text-secondary-400 mb-6">
            Enter your email address and we'll send you instructions to reset your password.
          </p>
        </div>
        
        <Card className="shadow-2xl border border-secondary-800 bg-secondary-900/90 backdrop-blur-sm">
          <CardBody className="p-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <Input
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
                startAdornment={<Mail size={18} />}
              />
              
              <Button
                type="submit"
                fullWidth
                isLoading={isLoading}
              >
                Send reset instructions
              </Button>
              
              <Link to="/login" className="block">
                <Button
                  variant="ghost"
                  fullWidth
                  leftIcon={<ArrowLeft size={18} />}
                >
                  Back to login
                </Button>
              </Link>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};