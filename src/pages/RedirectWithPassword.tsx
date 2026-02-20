// src/pages/RedirectWithPassword.tsx
import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PasswordUnlock } from '@/components/PasswordUnlock';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RedirectWithPassword() {
  const { shortCode } = useParams<{ shortCode: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [urlInfo, setUrlInfo] = useState<{
    title?: string;
    description?: string;
    targetUrl?: string;
    hasPassword: boolean;
  } | null>(null);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (shortCode) {
      // Fetch URL info to check if password is required
      fetchUrlInfo();
    }
  }, [shortCode]);

  const fetchUrlInfo = async () => {
    try {
      // This would be an API call to get URL info
      // For now, we'll simulate it
      setLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        setUrlInfo({
          title: 'Protected Link',
          description: 'This link contains sensitive information',
          targetUrl: 'https://example.com/protected-content',
          hasPassword: true,
        });
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching URL info:', error);
      setLoading(false);
    }
  };

  const handleUnlockSuccess = (data: any) => {
    // Store the unlock token/session
    localStorage.setItem(`unlock_${shortCode}`, JSON.stringify({
      token: data.token || 'unlocked',
      expiresAt: data.unlockedAt,
    }));
    
    // Redirect to the actual URL
    const targetUrl = urlInfo?.targetUrl || `/${shortCode}`;
    window.location.href = targetUrl;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-background/50">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50">
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="text-center">
            <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              Protected Content
            </h1>
            <p className="text-muted-foreground mt-2">
              This link is password protected for security
            </p>
          </div>

          {/* URL Info Card */}
          {urlInfo && (
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">
                      {urlInfo.title || 'Protected Link'}
                    </h3>
                    {urlInfo.description && (
                      <p className="text-muted-foreground text-sm mb-3">
                        {urlInfo.description}
                      </p>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="w-4 h-4 text-green-500" />
                      <span className="text-muted-foreground">
                        Requires password verification
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Password Unlock Form */}
          {shortCode && (
            <PasswordUnlock
              shortCode={shortCode}
              onSuccess={handleUnlockSuccess}
            />
          )}

          {/* Security Info */}
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <div className="inline-flex p-2 rounded-lg bg-gradient-to-r from-blue-500/10 to-blue-500/5">
                    <Shield className="w-5 h-5 text-blue-500" />
                  </div>
                  <h4 className="font-medium">End-to-End Encryption</h4>
                  <p className="text-xs text-muted-foreground">
                    Your data is encrypted in transit and at rest
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="inline-flex p-2 rounded-lg bg-gradient-to-r from-green-500/10 to-green-500/5">
                    <Lock className="w-5 h-5 text-green-500" />
                  </div>
                  <h4 className="font-medium">Zero-Knowledge</h4>
                  <p className="text-xs text-muted-foreground">
                    We never store your password in plain text
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="inline-flex p-2 rounded-lg bg-gradient-to-r from-purple-500/10 to-purple-500/5">
                    <Shield className="w-5 h-5 text-purple-500" />
                  </div>
                  <h4 className="font-medium">Audit Logs</h4>
                  <p className="text-xs text-muted-foreground">
                    All access attempts are logged and monitored
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}