// src/services/api.js
// This is a re-export file that points to the actual API in lib/api
import {
  authAPI,
  urlAPI,
  analyticsAPI,
  publicAPI,
  isAuthenticated,
  setAuthData,
  getUserData,
  getAuthToken,
  apiRequest,
  getRedirectPath,
  generateShortUrl,
  isValidUrl,
  createShortUrl
} from '@/lib/api';

// Re-export everything
export {
  authAPI,
  urlAPI,
  analyticsAPI,
  publicAPI,
  isAuthenticated,
  setAuthData,
  getUserData,
  getAuthToken,
  apiRequest,
  getRedirectPath,
  generateShortUrl,
  isValidUrl,
  createShortUrl
};

// Default export with all APIs
export default {
  authAPI,
  urlAPI,
  analyticsAPI,
  publicAPI,
  isAuthenticated,
  setAuthData,
  getUserData,
  getAuthToken,
  apiRequest,
  getRedirectPath,
  generateShortUrl,
  isValidUrl,
  createShortUrl
};