// src/components/RedirectHandler.tsx
import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Navigate } from 'react-router-dom';
import { urlAPI } from '@/lib/api';
import { PasswordUnlock } from './PasswordUnlock';

export function RedirectHandler() {
  const { shortCode } = useParams<{ shortCode: string }>();
  const [searchParams] = useSearchParams();
  const [requiresPassword, setRequiresPassword] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    if (shortCode) {
      checkUrl();
    }
  }, [shortCode]);

  const checkUrl = async () => {
    try {
      // Check if URL requires password
      const response = await urlAPI.getUrlDetails(shortCode!);
      
      if (response.data?.hasPassword) {
        setRequiresPassword(true);
        
        // Check if already unlocked
        const unlockData = localStorage.getItem(`unlock_${shortCode}`);
        if (unlockData) {
          const { expiresAt } = JSON.parse(unlockData);
          if (new Date() < new Date(expiresAt)) {
            setIsUnlocked(true);
          } else {
            localStorage.removeItem(`unlock_${shortCode}`);
          }
        }
      } else {
        // No password required, redirect immediately
        window.location.href = response.data?.originalUrl || '/';
      }
    } catch (error) {
      console.error('Error checking URL:', error);
    } finally {
      setIsChecking(false);
    }
  };

  const handleUnlockSuccess = (data: any) => {
    setIsUnlocked(true);
    // Store unlock session for future use
    localStorage.setItem(`unlock_${shortCode}`, JSON.stringify({
      token: data.token,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes
    }));
  };

  if (isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (requiresPassword && !isUnlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-background/50">
        <PasswordUnlock
          shortCode={shortCode!}
          onSuccess={handleUnlockSuccess}
        />
      </div>
    );
  }

  if (isUnlocked) {
    // Redirect to the actual URL
    return <Navigate to={`/${shortCode}`} replace />;
  }

  return null;
}