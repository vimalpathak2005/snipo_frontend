import { useState, useCallback } from 'react';
import { analyticsApi } from '@/lib/api';

export const useAnalytics = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getDashboardStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await analyticsApi.getDashboardStats();
      return data;
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred while fetching dashboard stats';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getUrlAnalytics = useCallback(async (shortCode: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await analyticsApi.getUrlAnalytics(shortCode);
      return data;
    } catch (err: any) {
      const errorMessage = err.message || `An error occurred while fetching analytics for ${shortCode}`;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getSimpleAnalytics = useCallback(async (shortCode: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await analyticsApi.getSimpleAnalytics(shortCode);
      return data;
    } catch (err: any) {
      const errorMessage = err.message || `An error occurred while fetching simple analytics`;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getSimpleDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await analyticsApi.getSimpleDashboard();
      return data;
    } catch (err: any) {
      const errorMessage = err.message || `An error occurred while fetching simple dashboard`;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getDashboardStats,
    getUrlAnalytics,
    getSimpleAnalytics,
    getSimpleDashboard,
    loading,
    error,
    clearError: () => setError(null),
  };
};