// src/components/PasswordUnlock.tsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Shield, Eye, AlertCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { urlAPI } from '@/lib/api';
import { cn } from '@/lib/utils';

interface PasswordUnlockProps {
  shortCode: string;
  onSuccess: (data: any) => void;
  redirectUrl?: string;
  className?: string;
}

export function PasswordUnlock({ 
  shortCode, 
  onSuccess, 
  redirectUrl,
  className 
}: PasswordUnlockProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Reset form when shortCode changes
    setPassword('');
    setError('');
    setSuccess(false);
    setAttempts(0);
    setIsLocked(false);
  }, [shortCode]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password.trim()) {
      setError('Please enter a password');
      return;
    }

    if (isLocked) {
      setError('Too many attempts. Please try again later.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await urlAPI.unlockUrl(shortCode, password);
      
      if (response.success) {
        setSuccess(true);
        toast.success('Access granted!');
        
        // Call onSuccess callback with the unlocked data
        onSuccess({
          ...response.data,
          unlockedAt: new Date().toISOString(),
        });

        // If redirectUrl is provided, navigate after a short delay
        if (redirectUrl) {
          setTimeout(() => {
            navigate(redirectUrl);
          }, 1500);
        }
      } else {
        throw new Error(response.error || 'Invalid password');
      }
    } catch (err: any) {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setIsLocked(true);
        setError('Too many failed attempts. Please try again in 5 minutes.');
        
        // Auto-unlock after 5 minutes
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
        }, 5 * 60 * 1000);
      } else {
        setError(err.message || 'Invalid password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn("w-full max-w-md mx-auto", className)}
      >
        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6 text-center">
            <div className="inline-flex p-3 rounded-full bg-green-100 mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              Access Granted!
            </h3>
            <p className="text-muted-foreground mb-4">
              You can now access this link
            </p>
            {redirectUrl && (
              <p className="text-sm text-muted-foreground">
                Redirecting in a moment...
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("w-full max-w-md mx-auto", className)}
    >
      <Card className="border-border shadow-lg">
        <CardHeader className="text-center pb-4">
          <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 mb-3">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-xl">Password Protected</CardTitle>
          <CardDescription>
            This link requires a password to access
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleUnlock} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {isLocked && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Too many failed attempts. Please wait 5 minutes before trying again.
                </AlertDescription>
              </Alert>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Enter Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the password for this link"
                disabled={loading || isLocked}
                className={cn(
                  "h-11 text-base",
                  error && "border-destructive focus-visible:ring-destructive"
                )}
              />
              {attempts > 0 && !isLocked && (
                <p className="text-xs text-muted-foreground">
                  {3 - attempts} attempt{3 - attempts !== 1 ? 's' : ''} remaining
                </p>
              )}
            </div>
            
            <div className="space-y-2 pt-2">
              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                disabled={loading || isLocked}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Unlock Link
                  </>
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                className="w-full h-11"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
            
            <div className="text-center pt-4 border-t">
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Shield className="w-3 h-3" />
                <span>Your password is never stored in plain text</span>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}