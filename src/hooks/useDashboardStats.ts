// frontend/src/hooks/useDashboardStats.ts
import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';
import { toast } from 'sonner';

export interface DashboardStats {
  summary: {
    totalUrls: number;
    totalClicks: number;
    activeUrls: number;
    todayClicks: number;
  };
  topUrls: Array<{
    shortCode: string;
    title: string;
    clicks: number;
    createdAt: string;
  }>;
  recentActivity: Array<{
    shortCode: string;
    title: string;
    clicks: number;
    lastClicked?: string;
  }>;
  topCountries: Array<{
    country: string;
    count: number;
  }>;
  performance: {
    cacheEnabled: boolean;
    cacheHitRate: string;
  };
}

export function useDashboardStats(autoRefresh = true) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.get('/url/dashboard/stats');
      
      if (response.data.success) {
        setStats(response.data.data);
      } else {
        throw new Error(response.data.error || 'Failed to fetch dashboard stats');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Unknown error';
      setError(errorMessage);
      
      toast.error('Failed to load dashboard', {
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();

    if (autoRefresh) {
      const interval = setInterval(fetchDashboardStats, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  return {
    stats,
    loading,
    error,
    refresh: fetchDashboardStats,
  };
}