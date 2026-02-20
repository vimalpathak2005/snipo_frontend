// src/pages/Login.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  LogIn,
  Shield
} from 'lucide-react';
import { authAPI, setAuthData } from '@/lib/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  e.stopPropagation();
  
  if (!formData.email || !formData.password) {
    toast.error('Please fill in all fields');
    return;
  }

  try {
    setLoading(true);
    
    const response = await authAPI.login(formData);
    
    // Check if response is an error object
    if (response && response.success === false) {
      // Handle different error cases
      if (response.code === 'INVALID_CREDENTIALS') {
        toast.error('Invalid Credentials', {
          description: 'The email or password you entered is incorrect.',
          duration: 5000
        });
      } else if (response.code === 'ACCOUNT_DEACTIVATED') {
        toast.error('Account Deactivated', {
          description: response.details || 'Your account has been deactivated.',
          duration: 10000,
          action: {
            label: 'Contact Support',
            onClick: () => window.location.href = 'mailto:support@snipzo.com'
          }
        });
      } else if (response.code === 'VERIFICATION_REQUIRED') {
        toast.warning('Email Verification Required', {
          description: 'Please verify your email before logging in.',
          action: {
            label: 'Resend Verification',
            onClick: () => handleResendVerification(formData.email)
          },
          duration: 10000,
        });
      } else if (response.code === 'ADMIN_ACCESS_REQUIRED') {
        toast.error('Administrator Access Required', {
          description: 'Only administrators can access this area.',
          duration: 8000
        });
      } else if (response.error) {
        // Generic error from backend
        toast.error(response.error);
      } else {
        // Fallback
        toast.error('Login failed. Please try again.');
      }
      return;
    }
    
    // Success case
    if (response?.success) {
      setAuthData(response.data.token, response.data.user);
      
      // Check if email is verified
      if (response.data.user.isVerified === false) {
        toast.warning('Email Verification Required', {
          description: 'Please verify your email to access all features.',
          action: {
            label: 'Resend Verification',
            onClick: () => handleResendVerification(response.data.user.email)
          },
          duration: 10000,
        });
      }
      
      toast.success('Welcome back!');
      
      // Check user role and redirect accordingly
      const user = response.data.user;
      let redirectTo = '/dashboard'; // Default for regular users
      
      // If admin, redirect to admin dashboard
      if (user.role === 'admin' || user.role === 'superadmin') {
        redirectTo = '/admin';
      }
      
      // Check if there's a stored redirect path
      const storedRedirect = sessionStorage.getItem('redirectAfterLogin');
      if (storedRedirect) {
        redirectTo = storedRedirect;
        sessionStorage.removeItem('redirectAfterLogin');
      }
      
      setTimeout(() => {
        navigate(redirectTo, { replace: true });
      }, 100);
    } else {
      // Should not reach here, but just in case
      toast.error('Login failed. Unexpected response.');
    }
    
  } catch (error: any) {
    // This catch block should rarely be hit now
    if (error.message && error.message.includes('Failed to fetch')) {
      toast.error('Cannot connect to server. Please check your network.');
    } else {
      toast.error(error.message || 'Login failed');
    }
  } finally {
    setLoading(false);
  }
};

// Add this function to handle resending verification
const handleResendVerification = async (email: string) => {
  try {
    const response = await authAPI.sendVerification(email);
    if (response.success) {
      toast.success('Verification email sent!', {
        description: 'Please check your inbox.',
      });
    }
  } catch (error: any) {
    toast.error('Failed to send verification email');
  }
};

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle Background */}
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
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">New here?</span>
            <Button variant="ghost" size="sm" asChild className="h-9">
              <Link to="/register">
                Create account
              </Link>
            </Button>
          </div>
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
                Welcome back to{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Snipzo
                </span>
              </h1>
              <p className="text-muted-foreground">
                Sign in to manage your links and analytics
              </p>
            </div>

            {/* Login Card */}
            <Card className="border-border/50 bg-card shadow-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl">Sign in to your account</CardTitle>
                <CardDescription>
                  Enter your credentials to continue
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-3">
                    <Label htmlFor="email">Email address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-11 h-11 rounded-lg"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <Button
                        type="button"
                        variant="link"
                        size="sm"
                        className="h-auto p-0 text-primary"
                        asChild
                      >
                        <Link to="/forgot-password">
                          Forgot password?
                        </Link>
                      </Button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="pl-11 pr-11 h-11 rounded-lg"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 h-9 w-9"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4 mr-2" />
                        Sign in
                      </>
                    )}
                  </Button>
                </form>

                {/* Sign Up Link */}
                <div className="text-center pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Don't have an account?{' '}
                    <Button variant="link" className="p-0 h-auto text-primary" asChild>
                      <Link to="/register">
                        Create one now
                      </Link>
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Security Info */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Enterprise-grade security</span>
              </div>
              <p className="text-xs text-muted-foreground/70">
                By continuing, you agree to our{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}