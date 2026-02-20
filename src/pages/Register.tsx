// src/pages/Register.tsx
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
  User, 
  Check, 
  X,
  Shield
} from 'lucide-react';
import { authAPI, setAuthData } from '@/lib/api';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Please fill in all fields');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }

    const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
    if (!usernameRegex.test(formData.username)) {
      toast.error('Username must be 3-20 characters (letters, numbers, dashes, underscores)');
      return false;
    }

    return true;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateForm()) return;

  try {
    setLoading(true);
    
    const response = await authAPI.register({
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });
    
    if (response.success) {
      // Store auth data
      setAuthData(response.data.token, response.data.user);
      
      // Check if verification email was sent
      if (response.requiresVerification || response.data.user.isVerified === false) {
        toast.success('Account Created!', {
          description: 'Please check your email to verify your account.',
          action: {
            label: 'Resend Email',
            onClick: () => handleResendVerification(formData.email)
          },
          duration: 10000,
        });
        
        // Optionally show verification reminder modal
      } else {
        toast.success('Account created successfully! Welcome to Snipzo!');
      }
      
      navigate('/dashboard');
    }
  } catch (error: any) {
    console.error('Registration failed:', error);
    toast.error(error.message || 'Registration failed');
  } finally {
    setLoading(false);
  }
};

// Add resend verification function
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

  const passwordStrength = () => {
    if (!formData.password) return 0;
    
    let strength = 0;
    if (formData.password.length >= 6) strength += 1;
    if (/[A-Z]/.test(formData.password)) strength += 1;
    if (/[0-9]/.test(formData.password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(formData.password)) strength += 1;
    
    return strength;
  };

  const getStrengthColor = () => {
    const strength = passwordStrength();
    if (strength === 0) return 'from-gray-400 to-gray-300';
    if (strength === 1) return 'from-red-500 to-orange-500';
    if (strength === 2) return 'from-orange-500 to-yellow-500';
    if (strength === 3) return 'from-yellow-500 to-green-500';
    return 'from-green-500 to-emerald-500';
  };

  const passwordRequirements = [
    { id: 'length', label: 'At least 6 characters', met: formData.password.length >= 6 },
    { id: 'uppercase', label: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { id: 'number', label: 'One number', met: /[0-9]/.test(formData.password) },
    { id: 'special', label: 'One special character', met: /[^A-Za-z0-9]/.test(formData.password) },
  ];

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
            <span className="text-sm text-muted-foreground">Already have an account?</span>
            <Button variant="ghost" size="sm" asChild className="h-9">
              <Link to="/login">
                Sign in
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
                Create your{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Snipzo account
                </span>
              </h1>
              <p className="text-muted-foreground">
                Get started with professional link management
              </p>
            </div>

            {/* Register Card */}
            <Card className="border-border/50 bg-card shadow-xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-xl">Create your account</CardTitle>
                <CardDescription>
                  Get started with your free account
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Register Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-3">
                    <Label htmlFor="username">Username</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="username"
                        name="username"
                        type="text"
                        placeholder="john_doe"
                        value={formData.username}
                        onChange={handleInputChange}
                        className="pl-11 h-11 rounded-lg"
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      3-20 characters. Letters, numbers, dashes, and underscores only.
                    </p>
                  </div>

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
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="pl-11 pr-11 h-11 rounded-lg"
                        required
                        minLength={6}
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
                    
                    {/* Password Strength */}
                    {formData.password && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Password strength</span>
                          <span className="text-sm font-semibold">
                            {passwordStrength() === 0 && 'Very Weak'}
                            {passwordStrength() === 1 && 'Weak'}
                            {passwordStrength() === 2 && 'Fair'}
                            {passwordStrength() === 3 && 'Good'}
                            {passwordStrength() === 4 && 'Strong'}
                          </span>
                        </div>
                        
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full bg-gradient-to-r ${getStrengthColor()} transition-all duration-500`}
                            style={{ width: `${(passwordStrength() / 4) * 100}%` }}
                          />
                        </div>
                        
                        {/* Requirements */}
                        <div className="space-y-2">
                          {passwordRequirements.map((req) => (
                            <div key={req.id} className="flex items-center gap-2">
                              {req.met ? (
                                <Check className="w-4 h-4 text-green-500" />
                              ) : (
                                <X className="w-4 h-4 text-muted-foreground" />
                              )}
                              <span className={`text-sm ${req.met ? 'text-green-600' : 'text-muted-foreground'}`}>
                                {req.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="pl-11 h-11 rounded-lg"
                        required
                      />
                    </div>
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <p className="text-sm text-red-500 flex items-center gap-1">
                        <X className="w-4 h-4" />
                        Passwords do not match
                      </p>
                    )}
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1 rounded border-border focus:ring-primary"
                      required
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the{' '}
                      <Link to="/terms" className="text-primary hover:underline">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link to="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-11 rounded-lg bg-primary hover:bg-primary/90"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Creating account...
                      </>
                    ) : (
                      'Create account'
                    )}
                  </Button>
                </form>

                {/* Sign In Link */}
                <div className="text-center pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Button variant="link" className="p-0 h-auto text-primary" asChild>
                      <Link to="/login">
                        Sign in instead
                      </Link>
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <div className="bg-muted/30 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">What you'll get:</h3>
              <div className="space-y-2">
                {[
                  '1,000 free links per month',
                  'Basic analytics & QR codes',
                  'Unlimited team members',
                  '99.9% uptime guarantee',
                  'No credit card required',
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Info */}
            <div className="text-center">
              <p className="text-xs text-muted-foreground/70">
                By creating an account, you agree to our{' '}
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