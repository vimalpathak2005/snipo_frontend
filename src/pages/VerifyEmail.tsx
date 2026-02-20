import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Mail, 
  Loader2, 
  ArrowRight,
  AlertCircle,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { authAPI } from '@/lib/api';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'expired'>('loading');
  const [message, setMessage] = useState('');
  const [userData, setUserData] = useState<any>(null);
  const [isResending, setIsResending] = useState(false);

  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('No verification token provided');
      return;
    }

    verifyToken(token);
  }, [token]);

  const verifyToken = async (token: string) => {
    try {
      console.log('🔍 Verifying email with token:', token);
      const response = await authAPI.verifyEmail(token);
      
      console.log('✅ Verification response:', response);
      
      if (response.success) {
        setStatus('success');
        setMessage(response.message || 'Email verified successfully!');
        setUserData(response.data.user);
        
        // Store new token if provided
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          localStorage.setItem('token_expires', (new Date().getTime() + 7 * 24 * 60 * 60 * 1000).toString());
        }

        toast.success('Email Verified!', {
          description: 'Your email has been verified successfully.',
        });

        // Redirect to dashboard after 3 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);

      } else {
        setStatus('error');
        setMessage(response.error || 'Failed to verify email');
      }
    } catch (error: any) {
      console.error('❌ Verification error:', error);
      
      if (error.message?.includes('expired') || error.message?.includes('Expired')) {
        setStatus('expired');
        setMessage('Verification link has expired. Please request a new one.');
      } else {
        setStatus('error');
        setMessage(error.message || 'Failed to verify email. Please try again.');
      }
    }
  };

  const handleResendVerification = async () => {
    const email = userData?.email || prompt('Please enter your email address:');
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsResending(true);
    try {
      const response = await authAPI.sendVerification(email);
      
      if (response.success) {
        toast.success('Verification email sent!', {
          description: 'Please check your inbox for the new verification link.',
        });
        
        setMessage('A new verification email has been sent. Please check your inbox.');
        
        if (status === 'expired') {
          setStatus('loading');
          setMessage('New verification email sent. Please check your inbox and click the new link.');
        }
      } else {
        toast.error('Failed to send verification email', {
          description: response.error || 'Please try again later.',
        });
      }
    } catch (error: any) {
      toast.error('Failed to send verification email', {
        description: error.message || 'Please try again later.',
      });
    } finally {
      setIsResending(false);
    }
  };

  const handleRedirectToLogin = () => {
    navigate('/login');
  };

  const handleRedirectToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-b from-primary/10 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="pt-8 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-70 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                <div className="text-primary-foreground font-bold text-lg">S</div>
              </div>
            </div>
            <span className="text-2xl font-bold tracking-tight">Snipzo</span>
          </Link>
          
          <Button variant="ghost" size="sm" asChild className="h-9">
            <Link to="/">
              Back to Home
            </Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Hero Text */}
            <div className="text-center space-y-4">
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-2">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Email Verification
              </h1>
              <p className="text-muted-foreground">
                {status === 'loading' && 'Verifying your email address...'}
                {status === 'success' && 'Email verification successful!'}
                {status === 'error' && 'Verification failed'}
                {status === 'expired' && 'Verification link expired'}
              </p>
            </div>

            {/* Verification Card */}
            <Card className="border-border/50 bg-card shadow-xl">
              <CardContent className="p-8">
                {/* Loading State */}
                {status === 'loading' && (
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <Loader2 className="w-16 h-16 animate-spin text-primary" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium">Verifying your email address...</p>
                      <p className="text-sm text-muted-foreground">
                        Please wait while we verify your email. This should only take a moment.
                      </p>
                    </div>
                  </div>
                )}

                {/* Success State */}
                {status === 'success' && (
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-medium text-lg">Email Verified Successfully! 🎉</p>
                      <p className="text-muted-foreground">
                        {message}
                      </p>
                      {userData && (
                        <div className="bg-muted/30 rounded-lg p-4">
                          <p className="text-sm font-medium">Account Details:</p>
                          <p className="text-sm text-muted-foreground">
                            {userData.username} • {userData.email}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <Button 
                        onClick={handleRedirectToDashboard}
                        className="w-full"
                        size="lg"
                      >
                        Go to Dashboard
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <p className="text-sm text-muted-foreground">
                        Redirecting automatically in 3 seconds...
                      </p>
                    </div>
                  </div>
                )}

                {/* Error State */}
                {status === 'error' && (
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                        <XCircle className="w-12 h-12 text-red-600" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-medium text-lg">Verification Failed</p>
                      <p className="text-muted-foreground">
                        {message}
                      </p>
                      <div className="bg-muted/30 rounded-lg p-4 text-left">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <p className="text-sm">
                            The verification link may be invalid or already used.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Button 
                        onClick={handleResendVerification}
                        className="w-full"
                        variant="default"
                        disabled={isResending}
                      >
                        {isResending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Mail className="w-4 h-4 mr-2" />
                            Resend Verification Email
                          </>
                        )}
                      </Button>
                      <Button 
                        onClick={handleRedirectToLogin}
                        className="w-full"
                        variant="outline"
                      >
                        Back to Login
                      </Button>
                    </div>
                  </div>
                )}

                {/* Expired State */}
                {status === 'expired' && (
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                        <AlertCircle className="w-12 h-12 text-yellow-600" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-medium text-lg">Verification Link Expired</p>
                      <p className="text-muted-foreground">
                        {message}
                      </p>
                      <div className="bg-muted/30 rounded-lg p-4 text-left">
                        <p className="text-sm">
                          Verification links are valid for 24 hours. Please request a new verification email.
                        </p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Button 
                        onClick={handleResendVerification}
                        className="w-full"
                        variant="default"
                        disabled={isResending}
                      >
                        {isResending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Mail className="w-4 h-4 mr-2" />
                            Send New Verification Email
                          </>
                        )}
                      </Button>
                      <Button 
                        onClick={handleRedirectToLogin}
                        className="w-full"
                        variant="outline"
                      >
                        Back to Login
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Help Information */}
            <Card className="border-border/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Need Help?</CardTitle>
                <CardDescription className="text-xs">
                  Common verification issues and solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-1 h-1 mt-2 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>Check your spam or junk folder</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1 h-1 mt-2 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>Make sure you're clicking the latest verification email</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1 h-1 mt-2 rounded-full bg-muted-foreground flex-shrink-0" />
                    <span>Contact support if you continue having issues</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}