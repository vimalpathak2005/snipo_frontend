import { useState, useCallback } from 'react';
import { authApi } from '@/lib/api';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await authApi.login(email, password);
      
      if (response.success) {
        // Store user info
        authApi.setUser(response.data.user);
        // Redirect to dashboard
        navigate('/dashboard');
        return response.data;
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred during login';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const register = useCallback(async (name: string, email: string, password: string, confirmPassword: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await authApi.register(name, email, password, confirmPassword);
      
      if (response.success) {
        // Store user info
        authApi.setUser(response.data.user);
        // Redirect to dashboard
        navigate('/dashboard');
        return response.data;
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred during registration';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const logout = useCallback(async () => {
    setLoading(true);
    
    try {
      await authApi.logout();
      navigate('/auth/login');
    } catch (err: any) {
      console.error('Logout error:', err);
      // Still redirect even if there's an error
      authApi.clear();
      navigate('/auth/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  const checkAuth = useCallback(() => {
    return authApi.isAuthenticated();
  }, []);

  const getUser = useCallback(() => {
    return authApi.getUser();
  }, []);

  return {
    login,
    register,
    logout,
    checkAuth,
    getUser,
    loading,
    error,
    clearError: () => setError(null),
  };
};