// frontend/src/hooks/useUrlAnalytics.ts
import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';

export interface UrlAnalytics {
  url: {
    id: string;
    originalUrl: string;
    shortUrl: string;
    shortCode: string;
    title: string;
    tags: string[];
    createdAt: string;
    expiresAt: string | null;
    isActive: boolean;
    isCustom: boolean;
  };
  analytics: {
    totalClicks: number;
    uniqueClicks: number;
    lastClicked: string | null;
    clickRate: string;
    realtime: any | null;
    clickLocations: Array<{
      country: string;
      city: string;
      count: number;
      lastClicked: string;
    }>;
    devices: {
      mobile: number;
      desktop: number;
      tablet: number;
      other: number;
    };
    browsers: {
      chrome: number;
      firefox: number;
      safari: number;
      edge: number;
      other: number;
    };
    referrers: Array<{
      domain: string;
      count: number;
      lastReferred: string;
    }>;
    cacheStats: {
      redisAvailable: boolean;
      redisClicks: number;
      databaseClicks: number;
    };
  };
}

export function useUrlAnalytics(shortCode: string) {
  const [analytics, setAnalytics] = useState<UrlAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await api.get(`/url/analytics/${shortCode}`);
        
        if (response.data.success) {
          setAnalytics(response.data.data);
        } else {
          throw new Error(response.data.error || 'Failed to fetch analytics');
        }
      } catch (err: any) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };

    if (shortCode) {
      fetchAnalytics();
      
      // Auto-refresh every 10 seconds for real-time updates
      const interval = setInterval(fetchAnalytics, 10000);
      return () => clearInterval(interval);
    }
  }, [shortCode]);

  return { analytics, loading, error };
}