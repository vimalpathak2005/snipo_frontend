// src/lib/api/urls.ts
import apiClient from './client';

export const urlsAPI = {
  // Get user's URLs
  getMyUrls: (params?: { page?: number; limit?: number; search?: string }) => 
    apiClient.get('/api/url/my-urls', { params }),
  
  // Create new URL
  createUrl: (data: { originalUrl: string; customAlias?: string; expiresAt?: string }) => 
    apiClient.post('/api/url/shorten', data),
  
  // Delete URL
  deleteUrl: (id: string) => apiClient.delete(`/api/url/${id}`),
  
  // Get URL analytics
  getUrlAnalytics: (shortCode: string) => 
    apiClient.get(`/api/analytics/${shortCode}`),
  
  // Get dashboard stats
  getDashboardStats: () => apiClient.get('/api/analytics/dashboard'),
};