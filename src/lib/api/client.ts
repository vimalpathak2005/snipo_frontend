// src/lib/api/client.ts
import axios, { AxiosInstance } from 'axios';
import { toast } from 'sonner';

// Use your existing VITE_API_URL without modification
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

console.log('API Base URL configured:', API_BASE_URL);

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL, // Use as-is (should be http://localhost:5000)
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Debug logging
        console.log('API Request to:', config.baseURL + config.url);
        
        return config;
      },
      (error) => {
        console.error('Request setup error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', {
          url: error.config?.url,
          status: error.response?.status,
          message: error.message
        });
        
        // Don't show toast for 404 or network errors on specific routes
        const url = error.config?.url || '';
        const shouldShowToast = !url.includes('/api/health') && 
                               !url.includes('/api/test') &&
                               error.response?.status !== 404;
        
        if (shouldShowToast) {
          if (error.response?.data?.message) {
            toast.error(error.response.data.message);
          } else if (error.message === 'Network Error') {
            toast.error('Cannot connect to server. Please check your connection.');
          } else {
            toast.error('An error occurred. Please try again.');
          }
        }
        
        return Promise.reject(error);
      }
    );
  }

  // GET request
  async get<T = any>(url: string, params?: any): Promise<T> {
    const response = await this.client.get<T>(url, { params });
    return response.data;
  }

  // POST request
  async post<T = any>(url: string, data?: any): Promise<T> {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  // PUT request
  async put<T = any>(url: string, data?: any): Promise<T> {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  // DELETE request
  async delete<T = any>(url: string, params?: any): Promise<T> {
    const response = await this.client.delete<T>(url, { params });
    return response.data;
  }
}

// Create singleton instance
const apiClient = new ApiClient();

export default apiClient;