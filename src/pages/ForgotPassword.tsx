import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  ArrowLeft, 
  CheckCircle,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { authAPI } from '@/lib/api';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    try {
      setLoading(true);
      
      const response = await authAPI.forgotPassword(email);
      
      if (response.success) {
        setEmailSent(true);
        toast.success('Password reset email sent!', {
          description: 'Check your inbox for instructions.',
        });
      }
    } catch (error: any) {
      toast.error('Failed to send reset email', {
        description: error.message || 'Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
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
            <Link to="/login">
              Back to Login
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
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Reset your password
              </h1>
              <p className="text-muted-foreground">
                {emailSent 
                  ? 'Check your email for instructions' 
                  : 'Enter your email to receive a reset link'}
              </p>
            </div>

            {/* Card */}
            <Card className="border-border/50 bg-card shadow-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl">
                  {emailSent ? 'Check Your Email' : 'Forgot Password'}
                </CardTitle>
                <CardDescription>
                  {emailSent 
                    ? 'We sent a password reset link to your email' 
                    : 'We\'ll send you a link to reset your password'}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {!emailSent ? (
                  // Request Form
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-3">
                      <Label htmlFor="email">Email address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-11 h-11 rounded-lg"
                          required
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Enter the email address associated with your account
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Reset Link'
                      )}
                    </Button>
                  </form>
                ) : (
                  // Success Message
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="font-medium">
                        Check your email
                      </p>
                      <p className="text-muted-foreground text-sm">
                        We sent a password reset link to <span className="font-medium">{email}</span>. 
                        The link will expire in 1 hour.
                      </p>
                      <div className="bg-muted/30 rounded-lg p-4 text-left">
                        <p className="text-sm">
                          <span className="font-medium">Didn't receive the email?</span>
                          <br />
                          • Check your spam folder
                          <br />
                          • Make sure you entered the correct email
                          <br />
                          • Wait a few minutes and try again
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Button 
                        onClick={handleBackToLogin}
                        className="w-full"
                        variant="outline"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Login
                      </Button>
                      
                      <Button 
                        onClick={() => setEmailSent(false)}
                        className="w-full"
                        variant="ghost"
                      >
                        Send to a different email
                      </Button>
                    </div>
                  </div>
                )}

                {/* Additional Info */}
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Remember your password?{' '}
                    <Button variant="link" className="p-0 h-auto text-primary" asChild>
                      <Link to="/login">
                        Sign in
                      </Link>
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <div className="bg-muted/30 rounded-lg p-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">Security Note:</span> For your protection, password reset links expire after 1 hour. 
                Never share reset links with anyone.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}