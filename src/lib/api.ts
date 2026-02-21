// src/lib/api.ts - CLEANED VERSION
import { toast } from 'sonner';
import { sitesAPI } from './api/sites';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Get auth token from localStorage
export const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Get user data
export const getUserData = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getAuthToken();
  const expires = localStorage.getItem('token_expires');
  
  if (!token || !expires) {
    return false;
  }
  
  const now = new Date().getTime();
  const expiresAt = parseInt(expires, 10);
  return now < expiresAt;
};

// Same function for both frontend (lib/api.ts) and backend
function isValidUrl(urlString: string) {
  try {
    let urlToCheck = urlString.trim();
    
    // Remove any whitespace
    urlToCheck = urlToCheck.replace(/\s+/g, '');
    
    // Add https:// if no protocol
    if (!urlToCheck.includes('://')) {
      urlToCheck = 'https://' + urlToCheck;
    }
    
    const url = new URL(urlToCheck);
    
    // Only allow http and https
    if (!['http:', 'https:'].includes(url.protocol)) {
      return false;
    }
    
    // Allow: localhost, IP addresses, or domains with dots
    const hostname = url.hostname;
    const validPatterns = [
      'localhost',
      '127.0.0.1',
      '192.168.',
      '10.',
      '172.(1[6-9]|2[0-9]|3[0-1]).' // Private IP ranges
    ];
    
    if (hostname.includes('.') || validPatterns.some(pattern => hostname.startsWith(pattern))) {
      return true;
    }
    
    // Also allow single-word domains (like local network)
    if (/^[a-zA-Z0-9-]+$/.test(hostname)) {
      return true;
    }
    
    return false;
    
  } catch (err) {
    return false;
  }
}

// Helper function to generate short URL preview
export const generateShortUrl = (shortCode: string): string => {
  const baseUrl = API_BASE_URL.replace('/api', '');
  return `${baseUrl}/${shortCode}`;
};

// Function to create short URL
export const createShortUrl = (data: any) => {
  return urlAPI.create(data);
};

// Clean API request wrapper
export const apiRequest = async (method: string, endpoint: string, data?: any) => {
  const token = getAuthToken();
  
  // Handle different endpoint formats
  let url;
  if (endpoint.startsWith('http')) {
    url = endpoint;
  } else if (endpoint.startsWith('/api')) {
    url = `${API_BASE_URL}${endpoint}`;
  } else {
    url = `${API_BASE_URL}/api${endpoint}`;
  }

  // Log the URL for debugging
  console.log(`🌐 API Request: ${method} ${url}`);

  // ... rest of the function

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    method,
    headers,
    mode: 'cors',
    credentials: 'include',
  };

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, config);
    const responseText = await response.text();
    
    // Handle 401 Unauthorized
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('token_expires');
      localStorage.removeItem('user');
      
      // Don't redirect if this is a login request
      if (!endpoint.includes('/auth/login')) {
        toast.error('Session expired. Please login again.');
        window.location.href = '/login';
      }
    }
    
    // Parse response
    if (!responseText.trim()) {
      return { success: true, message: 'Request successful' };
    }
    
    try {
      const jsonResponse = JSON.parse(responseText);
      
      // Add status info for error handling
      if (!response.ok) {
        jsonResponse._status = response.status;
        jsonResponse._ok = response.ok;
      }
      
      return jsonResponse;
    } catch (error) {
      return { success: false, error: responseText };
    }
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('Failed to fetch')) {
        toast.error('Cannot connect to server. Please check your connection.');
      }
    }
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
      _error: true,
      _networkError: true
    };
  }
};

// Auth API
export const authAPI = {
  register: (data: any) => apiRequest('POST', '/api/auth/register', data),
  login: (data: any) => apiRequest('POST', '/api/auth/login', data),
  getProfile: () => apiRequest('GET', '/api/auth/me'),
  updateProfile: (data: any) => apiRequest('PUT', '/api/auth/update', data),
  changePassword: (data: any) => apiRequest('PUT', '/api/auth/change-password', data),
  
  // Email verification endpoints
  sendVerification: (email: string) => apiRequest('POST', '/api/auth/send-verification', { email }),
  verifyEmail: (token: string) => apiRequest('GET', `/api/auth/verify-email?token=${token}`),
  checkVerification: () => apiRequest('GET', '/api/auth/check-verification'),
  
  // Password reset endpoints
  forgotPassword: (email: string) => apiRequest('POST', '/api/auth/forgot-password', { email }),
  verifyResetToken: (token: string) => apiRequest('POST', '/api/auth/verify-reset-token', { token }),
  resetPassword: (token: string, newPassword: string, confirmPassword: string) => 
    apiRequest('POST', '/api/auth/reset-password', { token, newPassword, confirmPassword }),
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('token_expires');
    toast.success('Logged out successfully');
  }
};

// URL Management API
export const urlAPI = {
  create: (data: any) => apiRequest('POST', '/api/url/shorten', data),
  
  getUserUrls: (params: any = {}) => {
    const { 
      page = 1, 
      limit = 20, 
      search, 
      status,      // Filter by status (active, inactive, expired, protected)
      sortBy,       // Sort field (createdAt, clicks, title)
      sortOrder     // Sort order (asc, desc)
    } = params;
    
    let query = `page=${page}&limit=${limit}`;
    
    if (search) {
      query += `&search=${encodeURIComponent(search)}`;
    }
    
    if (status) {
      query += `&status=${encodeURIComponent(status)}`;
    }
    
    if (sortBy) {
      query += `&sortBy=${encodeURIComponent(sortBy)}`;
    }
    
    if (sortOrder) {
      query += `&sortOrder=${encodeURIComponent(sortOrder)}`;
    }
    
    console.log('📡 API Request: getUserUrls with query:', query);
    return apiRequest('GET', `/api/url/my-urls?${query}`);
  },
  
  getUrlDetails: (shortCode: string) => apiRequest('GET', `/api/url/${shortCode}/details`),
  
  updateUrl: (shortCode: string, data: any) => apiRequest('PUT', `/api/url/${shortCode}`, data),
  
  deleteUrl: (shortCode: string) => apiRequest('DELETE', `/api/url/${shortCode}`),

  unlockUrl: (shortCode: string, password: string) => apiRequest('POST', `/api/url/${shortCode}/unlock`, { password }),
  
  getQRCode: (shortCode: string) => apiRequest('GET', `/api/url/qr/${shortCode}`),
};

// Analytics API
export const analyticsAPI = {
  getDashboard: () => apiRequest('GET', '/api/analytics/dashboard'),
  
  // FIXED: Better handling of analytics data
  getUrlAnalytics: (shortCode: string, period: string = '24h') => {
    console.log(`📊 Fetching analytics for ${shortCode} with period ${period}`);
    return apiRequest('GET', `/api/analytics/url/${shortCode}?period=${period}`);
  },

  
  getBulkAnalytics: (shortCodes: string[], period: string = '7d') => 
    apiRequest('POST', '/api/analytics/bulk', { shortCodes, period }),
  
  getPublicStats: (shortCode: string) => apiRequest('GET', `/api/stats/public/${shortCode}`),
  getPublicPage: async (pageId: string, params?: { preview?: boolean; password?: string }) => {
    try {
      const query = new URLSearchParams();
      if (params?.preview) query.append('preview', 'true');
      if (params?.password) query.append('password', params.password);
      
      const url = `/api/pages/public/${pageId}${query.toString() ? `?${query.toString()}` : ''}`;
      
      console.log(`Fetching public page from: ${url}`);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        credentials: 'include',
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Public page fetch error:', errorText);
        throw new Error(`Failed to load page: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to load page');
      }
      
      console.log('✅ Public page data loaded:', data.page);
      return data.page;
      
    } catch (error) {
      console.error('❌ Failed to fetch public page:', error);
      
      // Return fallback data for development
      return {
        title: 'Demo Page',
        content: {
          hero: {
            name: 'Demo User',
            title: 'Professional',
            tagline: 'This is a demo page. Create your own page to see real content.',
            profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop'
          },
          about: {
            title: 'About Me',
            content: 'This is a sample about section. Edit your page to add your own content.',
            skills: 'Skill 1, Skill 2, Skill 3'
          }
        },
        template: {
          name: 'Demo Template'
        },
        isPreview: true
      };
    }
  },

  trackPageInteraction: async (pageId: string, event: string, data: any) => {
    try {
      await fetch(`/api/pages/public/${pageId}/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ event, data }),
      });
    } catch (error) {
      console.error('Failed to track interaction:', error);
    }
  }

};

// Public API (no auth needed)
export const publicAPI = {
  getHealth: () => apiRequest('GET', '/health'),
  getCacheStatus: () => apiRequest('GET', '/cache-status'),
  getApiInfo: () => apiRequest('GET', '/'),
  
  redirect: (shortCode: string, password: string | null = null) => {
    const baseUrl = API_BASE_URL.replace('/api', '');
    const url = `${baseUrl}/${shortCode}${password ? `?password=${encodeURIComponent(password)}` : ''}`;
    window.open(url, '_blank');
  },
};

// Admin API - CLEANED
export const adminAPI = {
  getDashboardStats: () => apiRequest('GET', '/api/admin/dashboard/stats'),
  
  getSystemAnalytics: (days: number = 30) => 
    apiRequest('GET', `/api/admin/dashboard/analytics?days=${days}`),
  
  getUsers: (params: any = {}) => {
    const { page = 1, limit = 20, search, role, sortBy, sortOrder } = params;
    let query = `page=${page}&limit=${limit}`;
    if (search) query += `&search=${encodeURIComponent(search)}`;
    if (role) query += `&role=${role}`;
    if (sortBy) query += `&sortBy=${sortBy}`;
    if (sortOrder) query += `&sortOrder=${sortOrder}`;
    return apiRequest('GET', `/api/admin/users?${query}`);
  },
  
  getUserDetails: (userId: string) => apiRequest('GET', `/api/admin/users/${userId}`),
  
  updateUser: (userId: string, data: any) => apiRequest('PATCH', `/api/admin/users/${userId}`, data),
  
  deleteUser: (userId: string) => apiRequest('DELETE', `/api/admin/users/${userId}`),
  
  getUrls: (params: any = {}) => {
    const { page = 1, limit = 50, search, userId, active, popular, hasPassword, sortBy, sortOrder } = params;
    let query = `page=${page}&limit=${limit}`;
    if (search) query += `&search=${encodeURIComponent(search)}`;
    if (userId) query += `&userId=${userId}`;
    if (active !== undefined) query += `&active=${active}`;
    if (popular !== undefined) query += `&popular=${popular}`;
    if (hasPassword !== undefined) query += `&hasPassword=${hasPassword}`;
    if (sortBy) query += `&sortBy=${sortBy}`;
    if (sortOrder) query += `&sortOrder=${sortOrder}`;
    return apiRequest('GET', `/api/admin/urls?${query}`);
  },
  
  getUrlDetails: (urlId: string) => apiRequest('GET', `/api/admin/urls/${urlId}`),
  
  updateUrl: (urlId: string, data: any) => apiRequest('PATCH', `/api/admin/urls/${urlId}`, data),
  
  deleteUrl: (urlId: string) => apiRequest('DELETE', `/api/admin/urls/${urlId}`),
  
  search: (query: string, type: string = 'all', limit: number = 20) => 
    apiRequest('GET', `/api/admin/search?query=${encodeURIComponent(query)}&type=${type}&limit=${limit}`),
};

// Set authentication data
export const setAuthData = (token: string, user: any) => {
  const expiresAt = new Date().getTime() + (7 * 24 * 60 * 60 * 1000); // 7 days
  
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token_expires', expiresAt.toString());
};

// Check if we need to redirect after login
export const getRedirectPath = (): string => {
  const redirect = sessionStorage.getItem('redirectAfterLogin');
  const path = redirect || '/dashboard';
  sessionStorage.removeItem('redirectAfterLogin');
  return path;
};

// Helper to extract data from API response
export const extractData = (response: any) => {
  if (!response) {
    return null;
  }
  
  if (response.data !== undefined) {
    return response.data;
  }
  
  return response;
};

// src/lib/api.ts - COMPLETE UPDATED VERSION WITH BLOG API

// ... (keep all existing imports and code above - authAPI, urlAPI, analyticsAPI, etc.)

// Add to your blogAPI object

export const blogAPI = {
  // Get all posts for a page
  getPosts: async (pageId: string, params?: { status?: string; search?: string }) => {
    try {
      let url = `/api/blog/page/${pageId}/posts`;
      if (params) {
        const q = new URLSearchParams();
        if (params.status) q.append('status', params.status);
        if (params.search) q.append('search', params.search);
        url += `?${q.toString()}`;
      }
      const response = await apiRequest('GET', url);
      return {
        success: response?.success !== false,
        posts: response?.posts || []
      };
    } catch (error) {
      return { success: false, posts: [] };
    }
  },

  // Create new post
  createPost: async (pageId: string, data: any) => {
    try {
      const response = await apiRequest('POST', `/api/blog/page/${pageId}/posts`, data);
      return {
        success: response?.success !== false,
        post: response?.post,
        message: response?.message
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get single post
  getPost: async (postId: string) => {
    try {
      const response = await apiRequest('GET', `/api/blog/posts/${postId}`);
      return {
        success: response?.success !== false,
        post: response?.post
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Update post
  updatePost: async (postId: string, data: any) => {
    try {
      const response = await apiRequest('PUT', `/api/blog/posts/${postId}`, data);
      return {
        success: response?.success !== false,
        post: response?.post,
        message: response?.message
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Delete post
  deletePost: async (postId: string) => {
    try {
      const response = await apiRequest('DELETE', `/api/blog/posts/${postId}`);
      return {
        success: response?.success !== false,
        message: response?.message
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get published posts for public view
  getPublicPosts: async (pageId: string) => {
    try {
      const response = await apiRequest('GET', `/api/blog/public/page/${pageId}/posts`);
      return {
        success: response?.success !== false,
        posts: response?.posts || []
      };
    } catch (error) {
      return { success: false, posts: [] };
    }
  },

  // Get single published post by slug
  getPublicPost: async (slug: string) => {
    try {
      const response = await apiRequest('GET', `/api/blog/public/post/${slug}`);
      return {
        success: response?.success !== false,
        post: response?.post
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ====================== PAGES API ======================
export const pagesAPI = {
  // =================== TEMPLATES ===================
  
  getTemplates: async (params?: any) => {
    try {
      let query = '';
      if (params) {
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== undefined && params[key] !== null) {
            queryParams.append(key, params[key].toString());
          }
        });
        query = `?${queryParams.toString()}`;
      }
      
      const response = await apiRequest('GET', `/api/pages/templates${query}`);
      return {
        success: response?.success !== false,
        templates: response?.templates || [],
        pagination: response?.pagination || { page: 1, limit: 20, total: 0, pages: 1 }
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch templates',
        templates: [],
        pagination: { page: 1, limit: 20, total: 0, pages: 1 }
      };
    }
  },
  
  getTemplate: async (id: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/templates/${id}`);
      return {
        success: response?.success !== false,
        template: response?.template || null,
        error: response?.error,
        templateFields: response?.templateFields || [],
        formStructure: response?.formStructure || []
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch template',
        template: null,
        templateFields: [],
        formStructure: []
      };
    }
  },

  // =================== PAGES CRUD ===================
  
  getPages: async (params?: any) => {
    try {
      let query = '';
      if (params) {
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== undefined && params[key] !== null) {
            queryParams.append(key, params[key].toString());
          }
        });
        query = `?${queryParams.toString()}`;
      }
      
      const response = await apiRequest('GET', `/api/pages${query}`);
      return {
        success: response?.success !== false,
        pages: response?.pages || [],
        pagination: response?.pagination || { page: 1, limit: 10, total: 0, pages: 1 }
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch pages',
        pages: [],
        pagination: { page: 1, limit: 10, total: 0, pages: 1 }
      };
    }
  },
  
  getPage: async (id: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/${id}`);
      return {
        success: response?.success !== false,
        page: response?.page || null,
        templateFields: response?.templateFields || [],
        formStructure: response?.formStructure || [],
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch page',
        page: null,
        templateFields: [],
        formStructure: []
      };
    }
  },
  
  createPage: async (data: any) => {
    try {
      const response = await apiRequest('POST', '/api/pages', data);
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to create page',
        page: null 
      };
    }
  },
  
  updatePageContent: async (id: string, data: any) => {
    try {
      const response = await apiRequest('PUT', `/api/pages/${id}/content`, data);
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to update page',
        page: null 
      };
    }
  },

  updatePageSettings: async (id: string, data: any) => {
    try {
      const response = await apiRequest('PUT', `/api/pages/${id}/settings`, data);
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to update settings',
        page: null 
      };
    }
  },
  
  deletePage: async (id: string) => {
    try {
      const response = await apiRequest('DELETE', `/api/pages/${id}`);
      return {
        success: response?.success !== false,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to delete page' 
      };
    }
  },
  
  // =================== PAGE PUBLISHING ===================
  
  publishPage: async (id: string, isPublished: boolean = true, publishAt?: string) => {
    try {
      const response = await apiRequest('PUT', `/api/pages/${id}/publish`, { 
        isPublished,
        ...(publishAt && { publishAt })
      });
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to publish page',
        page: null 
      };
    }
  },

  // =================== PAGE DUPLICATION ===================
  
  duplicatePage: async (id: string, data?: any) => {
    try {
      const response = await apiRequest('POST', `/api/pages/${id}/duplicate`, data || {});
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to duplicate page',
        page: null 
      };
    }
  },

  // =================== SLUG MANAGEMENT ===================
  
  checkSlugAvailability: async (slug: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/slug/${slug}/check`);
      return {
        success: response?.success !== false,
        available: response?.available || false,
        suggestions: response?.suggestions || [],
        message: response?.message,
        existingPage: response?.existingPage
      };
    } catch (error) {
      return { 
        success: false, 
        available: false,
        error: error instanceof Error ? error.message : 'Failed to check slug'
      };
    }
  },

  // =================== ANALYTICS ===================
  
  getPageAnalytics: async (id: string, params?: any) => {
    try {
      let query = '';
      if (params) {
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== undefined && params[key] !== null) {
            queryParams.append(key, params[key].toString());
          }
        });
        query = `?${queryParams.toString()}`;
      }
      
      const response = await apiRequest('GET', `/api/pages/${id}/analytics${query}`);
      return {
        success: response?.success !== false,
        analytics: response?.analytics || null,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch analytics',
        analytics: null 
      };
    }
  },

  getPageAnalyticsVisits: async (id: string, params?: any) => {
    try {
      let query = '';
      if (params) {
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== undefined && params[key] !== null) {
            queryParams.append(key, params[key].toString());
          }
        });
        query = `?${queryParams.toString()}`;
      }
      
      const response = await apiRequest('GET', `/api/pages/${id}/analytics/visits${query}`);
      return {
        success: response?.success !== false,
        visits: response?.visits || [],
        pagination: response?.pagination || { page: 1, limit: 20, total: 0, pages: 1 },
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch visits',
        visits: [],
        pagination: { page: 1, limit: 20, total: 0, pages: 1 }
      };
    }
  },

  getPageAnalyticsSummary: async (id: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/${id}/analytics/summary`);
      return {
        success: response?.success !== false,
        summary: response?.summary || null,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch analytics summary',
        summary: null 
      };
    }
  },

  exportAnalytics: async (id: string, format: string = 'json', params?: any) => {
    try {
      let query = `?format=${format}`;
      if (params) {
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
          if (params[key] !== undefined && params[key] !== null) {
            queryParams.append(key, params[key].toString());
          }
        });
        if (queryParams.toString()) {
          query += `&${queryParams.toString()}`;
        }
      }
      
      const url = `${API_BASE_URL}/api/pages/${id}/analytics/export${query}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Accept': format === 'csv' ? 'text/csv' : 'application/json'
        },
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error(`Failed to export: ${response.status}`);
      }
      
      const blob = await response.blob();
      const filename = response.headers.get('Content-Disposition')?.split('filename=')[1]?.replace(/"/g, '') 
        || `analytics-export.${format}`;
      
      const urlObj = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = urlObj;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(urlObj);
      document.body.removeChild(a);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to export analytics'
      };
    }
  },

  // =================== PUBLIC PAGES ===================
  
  getPublicPage: async (shortId: string, params?: { preview?: boolean; password?: string }) => {
    try {
      let query = '';
      if (params?.preview) query = '?preview=true';
      
      const url = `${API_BASE_URL}/api/pages/public/${shortId}${query}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(params?.password && { 'X-Page-Password': params.password })
        },
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error(`Failed to load page: ${response.status}`);
      }
      
      const data = await response.json();
      return data.page || data.data || data;
      
    } catch (error) {
      console.error('Failed to fetch public page:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to load page',
        isPreview: true,
        title: 'Demo Page',
        content: {
          hero: {
            full_name: 'Demo User',
            title: 'Professional',
            tagline: 'This is a demo page. Create your own page to see real content.',
          }
        }
      };
    }
  },

  trackPageEvent: async (shortId: string, event: string, data?: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/pages/public/${shortId}/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ event, data }),
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error(`Failed to track event: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Failed to track event:', error);
      return { success: false };
    }
  },

  // =================== IMAGE MANAGEMENT ===================
  
  getPageImages: async (pageId: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/${pageId}/images`);
      return {
        success: response?.success !== false,
        images: response?.images || [],
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch images',
        images: [] 
      };
    }
  },

  addPageImage: async (pageId: string, imageData: any) => {
    try {
      const response = await apiRequest('POST', `/api/pages/${pageId}/images`, imageData);
      return {
        success: response?.success !== false,
        image: response?.image || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to add image',
        image: null 
      };
    }
  },

  deletePageImage: async (pageId: string, imageId: string) => {
    try {
      const response = await apiRequest('DELETE', `/api/pages/${pageId}/images/${imageId}`);
      return {
        success: response?.success !== false,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to delete image'
      };
    }
  },

  // =================== VERSION CONTROL ===================
  
  getPageVersions: async (id: string) => {
    try {
      const response = await apiRequest('GET', `/api/pages/${id}/versions`);
      return {
        success: response?.success !== false,
        versions: response?.versions || [],
        currentVersion: response?.currentVersion || 1,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch versions',
        versions: [],
        currentVersion: 1
      };
    }
  },

  restorePageVersion: async (id: string, version: string, note?: string) => {
    try {
      const response = await apiRequest('POST', `/api/pages/${id}/restore/${version}`, { note });
      return {
        success: response?.success !== false,
        page: response?.page || null,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to restore version',
        page: null 
      };
    }
  },

  // =================== BULK OPERATIONS ===================
  
  bulkUpdatePages: async (pageIds: string[], updates: any) => {
    try {
      const response = await apiRequest('POST', '/api/pages/bulk/update', { pageIds, updates });
      return {
        success: response?.success !== false,
        message: response?.message,
        modifiedCount: response?.modifiedCount || 0,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to bulk update pages',
        modifiedCount: 0
      };
    }
  },

  bulkDeletePages: async (pageIds: string[]) => {
    try {
      const response = await apiRequest('POST', '/api/pages/bulk/delete', { pageIds });
      return {
        success: response?.success !== false,
        message: response?.message,
        deletedCount: response?.deletedCount || 0,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to bulk delete pages',
        deletedCount: 0
      };
    }
  },

  // =================== DASHBOARD ===================
  
  getDashboardStats: async () => {
    try {
      const response = await apiRequest('GET', '/api/pages/dashboard/stats');
      return {
        success: response?.success !== false,
        stats: response?.stats || null,
        error: response?.error
      };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch dashboard stats',
        stats: null 
      };
    }
  },

  // =================== UTILITIES ===================
  
  getPagePreview: async (shortId: string, data?: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/pages/preview/${shortId}`, {
        method: 'GET',
        headers: {
          'Accept': 'text/html'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to load preview: ${response.status}`);
      }
      
      return await response.text();
    } catch (error) {
      console.error('Failed to fetch preview:', error);
      return null;
    }
  }
};

// ====================== USER API ======================
export const userAPI = {
  getProfile: () => apiRequest('GET', '/api/user/profile'),
  
  updateProfile: (data: { username?: string; preferences?: any }) => 
    apiRequest('PUT', '/api/user/profile', data),
  
  uploadProfilePhoto: async (file: File) => {
    const formData = new FormData();
    formData.append('profilePhoto', file);
    
    const token = getAuthToken();
    const url = `${API_BASE_URL}/api/user/profile-photo`;
    
    try {
      console.log('📤 Uploading profile photo...');
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });
      
      const data = await response.json();
      console.log('📥 Profile photo upload response:', data);
      
      if (data.success && data.data?.profilePhoto) {
        console.log('✅ Profile photo URL received:', data.data.profilePhoto);
        
        const userData = getUserData();
        if (userData) {
          userData.profilePhoto = data.data.profilePhoto;
          userData.avatar = data.data.profilePhoto;
          localStorage.setItem('user', JSON.stringify(userData));
          console.log('💾 Updated user in localStorage:', userData);
        }
        
        window.dispatchEvent(new CustomEvent('user:update', {
          detail: { 
            profilePhoto: data.data.profilePhoto,
            avatar: data.data.profilePhoto
          }
        }));
      }
      
      return data;
    } catch (error) {
      console.error('❌ Profile photo upload error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Upload failed' 
      };
    }
  },
  
  removeProfilePhoto: async () => {
    try {
      const response = await apiRequest('DELETE', '/api/user/profile-photo');
      
      if (response.success) {
        const userData = getUserData();
        if (userData) {
          userData.profilePhoto = null;
          userData.avatar = null;
          localStorage.setItem('user', JSON.stringify(userData));
        }
        
        window.dispatchEvent(new CustomEvent('user:update', {
          detail: { profilePhoto: null, avatar: null }
        }));
      }
      
      return response;
    } catch (error) {
      console.error('❌ Profile photo removal error:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to remove profile photo' 
      };
    }
  },
  
  changePassword: (data: { currentPassword: string; newPassword: string }) => 
    apiRequest('PUT', '/api/user/change-password', data),
  
  getStats: () => apiRequest('GET', '/api/user/stats'),
};

// ====================== EXPORT ALL ======================
export default {
  authAPI,
  urlAPI,
  analyticsAPI,
  publicAPI,
  adminAPI,
  pagesAPI,
  blogAPI, // Added blogAPI
  sitesAPI,
  userAPI,
  isAuthenticated,
  setAuthData,
  getUserData,
  getAuthToken,
  apiRequest,
  getRedirectPath,
  generateShortUrl,
  isValidUrl,
  createShortUrl,
  extractData,
};