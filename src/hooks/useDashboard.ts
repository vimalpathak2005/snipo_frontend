import { useState, useEffect } from 'react';
import { analyticsAPI } from '@/lib/api'; // Fixed import
import type { DashboardStats, UserUrlsResponse } from '@/types/analytics';

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [urls, setUrls] = useState<UserUrlsResponse | null>(null);
  const [loading, setLoading] = useState({ stats: true, urls: true });
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    try {
      setLoading({ stats: true, urls: true });
      setError(null);

      const [statsData, urlsData] = await Promise.allSettled([
        analyticsAPI.getDashboardStats(),
        analyticsAPI.getUserUrls({ 
          page: 1, 
          limit: 5, 
          sortBy: 'clicks', 
          sortOrder: 'desc' 
        }),
      ]);

      if (statsData.status === 'fulfilled') {
        setStats(statsData.value);
      } else {
        console.error('Failed to fetch stats:', statsData.reason);
      }

      if (urlsData.status === 'fulfilled') {
        setUrls(urlsData.value);
      } else {
        console.error('Failed to fetch URLs:', urlsData.reason);
      }
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message || 'Failed to fetch dashboard data');
    } finally {
      setLoading({ stats: false, urls: false });
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const refresh = () => {
    fetchDashboardData();
  };

  return {
    stats,
    urls,
    loading: loading.stats || loading.urls,
    error,
    refresh,
  };
};