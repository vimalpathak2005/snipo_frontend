// src/hooks/useLinks.ts
import { useState, useEffect, useCallback } from 'react';
import { urlAPI } from '@/lib/api';
import { toast } from 'sonner';

// Update these interfaces to match your API response
export interface Link {
  _id: string;
  id?: string; // Alias for _id for compatibility
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  title: string;
  tags: string[];
  clicks: number;
  uniqueClicks: number;
  lastClicked: string | null;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
  isCustom: boolean;
  customAlias?: string;
  qrCode?: string;
  userId?: string;
  password?: string | null;
  clicks24h?: number;
  topCountry?: string;
  performance?: {
    avgDaily?: string;
  };
}

export interface LinksSummary {
  totalUrls: number;
  totalClicks: number;
  activeUrls: number;
  todayClicks?: number;
  totalUniqueClicks?: number;
  clicks24h?: number;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse {
  success: boolean;
  data?: any;
  error?: string;
  message?: string;
}

export const useLinks = () => {
  const [links, setLinks] = useState<Link[]>([]);
  const [summary, setSummary] = useState<LinksSummary>({
    totalUrls: 0,
    totalClicks: 0,
    activeUrls: 0,
    todayClicks: 0,
    totalUniqueClicks: 0,
    clicks24h: 0,
  });
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchLinks = useCallback(async (page: number = 1, search: string = '') => {
    try {
      setLoading(true);
      setError(null);
      
      const params: Record<string, any> = {
        page,
        limit: 10,
      };
      
      if (search && search.trim() !== '') {
        params.search = search.trim();
      }
      
      const response = await urlAPI.getUserUrls(params);
      
      if (response.success) {
        const data = response.data || {};
        
        // Process links data
        const processedLinks: Link[] = (data.urls || []).map((link: any) => ({
          _id: link._id || link.id || '',
          id: link._id || link.id || '', // For compatibility
          originalUrl: link.originalUrl || '',
          shortUrl: link.shortUrl || '',
          shortCode: link.shortCode || '',
          title: link.title || 'Untitled Link',
          tags: Array.isArray(link.tags) ? link.tags : [],
          clicks: link.clicks || 0,
          uniqueClicks: link.uniqueClicks || 0,
          lastClicked: link.lastClicked || null,
          isActive: link.isActive !== false, // Default to true
          expiresAt: link.expiresAt || null,
          createdAt: link.createdAt || new Date().toISOString(),
          updatedAt: link.updatedAt || link.createdAt || new Date().toISOString(),
          isCustom: !!link.customAlias,
          customAlias: link.customAlias,
          qrCode: link.qrCode,
          userId: link.userId,
          password: link.password,
          clicks24h: link.clicks24h || 0,
          topCountry: link.topCountry,
          performance: link.performance,
        }));
        
        setLinks(processedLinks);
        
        // Update summary from API or calculate
        if (data.summary) {
          setSummary({
            totalUrls: data.summary.totalUrls || 0,
            totalClicks: data.summary.totalClicks || 0,
            activeUrls: data.summary.activeUrls || 0,
            todayClicks: data.summary.todayClicks || 0,
            totalUniqueClicks: data.summary.totalUniqueClicks || 0,
            clicks24h: data.summary.clicks24h || 0,
          });
        } else {
          // Calculate from links if no summary provided
          const activeUrls = processedLinks.filter(link => link.isActive).length;
          const totalClicks = processedLinks.reduce((sum, link) => sum + (link.clicks || 0), 0);
          const uniqueClicks = processedLinks.reduce((sum, link) => sum + (link.uniqueClicks || 0), 0);
          
          setSummary({
            totalUrls: processedLinks.length,
            totalClicks,
            activeUrls,
            totalUniqueClicks: uniqueClicks,
            todayClicks: 0,
            clicks24h: 0,
          });
        }
        
        // Update pagination
        if (data.pagination) {
          setPagination({
            page: data.pagination.page || 1,
            limit: data.pagination.limit || 10,
            total: data.pagination.total || processedLinks.length,
            pages: data.pagination.pages || 1,
          });
        } else {
          setPagination({
            page,
            limit: 10,
            total: processedLinks.length,
            pages: Math.ceil(processedLinks.length / 10),
          });
        }
        
        setCurrentPage(page);
      } else {
        console.warn('API returned success: false', response);
        setError(response.error || 'Failed to fetch links');
        setLinks([]);
        setSummary({
          totalUrls: 0,
          totalClicks: 0,
          activeUrls: 0,
          todayClicks: 0,
          totalUniqueClicks: 0,
          clicks24h: 0,
        });
      }
    } catch (error: any) {
      console.error('Error fetching links:', error);
      setError(error.message || 'Failed to fetch links');
      
      // Check if it's an authentication error
      if (error?.message?.includes('Session expired') || 
          error?.message?.includes('Unauthorized') ||
          error?.status === 401) {
        toast.error('Session expired', {
          description: 'Please login again',
        });
        
        // Clear auth data
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('token_expires');
        
        // Redirect to login after a delay
        setTimeout(() => {
          window.location.href = '/login';
        }, 1000);
        return;
      }
      
      toast.error('Failed to fetch links', {
        description: error?.message || 'Network error',
      });
      
      // Set empty state on error
      setLinks([]);
      setSummary({
        totalUrls: 0,
        totalClicks: 0,
        activeUrls: 0,
        todayClicks: 0,
        totalUniqueClicks: 0,
        clicks24h: 0,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const createLink = async (data: any): Promise<Link | null> => {
    try {
      const response = await urlAPI.create(data);
      
      if (response.success && response.data) {
        toast.success('Link created successfully!');
        
        // Process the created link
        const newLink: Link = {
          _id: response.data.id || response.data._id || '',
          id: response.data.id || response.data._id || '',
          originalUrl: response.data.originalUrl,
          shortUrl: response.data.shortUrl,
          shortCode: response.data.shortCode,
          title: response.data.title || 'Untitled Link',
          tags: response.data.tags || [],
          clicks: response.data.clicks || 0,
          uniqueClicks: response.data.uniqueClicks || 0,
          lastClicked: response.data.lastClicked || null,
          isActive: response.data.isActive !== false,
          expiresAt: response.data.expiresAt || null,
          createdAt: response.data.createdAt || new Date().toISOString(),
          updatedAt: response.data.updatedAt || response.data.createdAt || new Date().toISOString(),
          isCustom: !!response.data.customAlias,
          customAlias: response.data.customAlias,
        };
        
        // Refresh the list
        await fetchLinks(currentPage, searchQuery);
        
        return newLink;
      } else {
        toast.error('Failed to create link', {
          description: response.error || 'Unknown error',
        });
        return null;
      }
    } catch (error: any) {
      console.error('Create link error:', error);
      toast.error('Failed to create link', {
        description: error?.message || 'Network error',
      });
      throw error;
    }
  };

  const updateLink = async (shortCode: string, data: any): Promise<Link | null> => {
    try {
      const response = await urlAPI.update(shortCode, data);
      
      if (response.success && response.data) {
        toast.success('Link updated successfully!');
        
        // Process the updated link
        const updatedLink: Link = {
          _id: response.data.id || '',
          id: response.data.id || '',
          originalUrl: response.data.originalUrl,
          shortUrl: response.data.shortUrl,
          shortCode: response.data.shortCode,
          title: response.data.title || 'Untitled Link',
          tags: response.data.tags || [],
          clicks: response.data.clicks || 0,
          uniqueClicks: response.data.uniqueClicks || 0,
          lastClicked: response.data.lastClicked || null,
          isActive: response.data.isActive !== false,
          expiresAt: response.data.expiresAt || null,
          createdAt: response.data.createdAt || new Date().toISOString(),
          updatedAt: response.data.updatedAt || response.data.createdAt || new Date().toISOString(),
          isCustom: !!response.data.customAlias,
          customAlias: response.data.customAlias,
        };
        
        // Update the local state
        setLinks(prevLinks => 
          prevLinks.map(link => 
            link.shortCode === shortCode ? { ...link, ...updatedLink } : link
          )
        );
        
        return updatedLink;
      } else {
        toast.error('Failed to update link', {
          description: response.error || 'Unknown error',
        });
        return null;
      }
    } catch (error: any) {
      console.error('Update link error:', error);
      toast.error('Failed to update link', {
        description: error?.message || 'Network error',
      });
      throw error;
    }
  };

  const deleteLink = async (shortCode: string): Promise<boolean> => {
    try {
      const response = await urlAPI.delete(shortCode);
      
      if (response.success) {
        toast.success('Link deleted successfully!');
        
        // Update local state
        setLinks(prevLinks => prevLinks.filter(link => link.shortCode !== shortCode));
        
        // Update summary
        setSummary(prev => ({
          ...prev,
          totalUrls: Math.max(0, prev.totalUrls - 1),
        }));
        
        // Refresh the list
        await fetchLinks(currentPage, searchQuery);
        
        return true;
      } else {
        toast.error('Failed to delete link', {
          description: response.error || 'Unknown error',
        });
        return false;
      }
    } catch (error: any) {
      console.error('Delete link error:', error);
      toast.error('Failed to delete link', {
        description: error?.message || 'Network error',
      });
      throw error;
    }
  };

  const toggleLinkStatus = async (shortCode: string): Promise<boolean> => {
    const link = links.find(l => l.shortCode === shortCode);
    if (!link) {
      toast.error('Link not found');
      return false;
    }

    try {
      await updateLink(shortCode, {
        isActive: !link.isActive
      });
      return true;
    } catch (error) {
      // Error already handled in updateLink
      return false;
    }
  };

  const searchLinks = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    fetchLinks(1, query);
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > pagination.pages) return;
    setCurrentPage(page);
    fetchLinks(page, searchQuery);
  };

  const getLinkByShortCode = (shortCode: string): Link | undefined => {
    return links.find(link => link.shortCode === shortCode);
  };

  const getLinkById = (id: string): Link | undefined => {
    return links.find(link => link._id === id || link.id === id);
  };

  // Helper functions
  const formatNumber = (num: number): string => {
    return num.toLocaleString();
  };

  const formatDate = (dateString: string | null): string => {
    if (!dateString) return 'Never';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Invalid date';
    }
  };

  const getRelativeTime = (dateString: string | null): string => {
    if (!dateString) return 'Never';
    
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);
      
      if (diffMins < 1) return 'just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays < 7) return `${diffDays}d ago`;
      
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    } catch {
      return 'Invalid date';
    }
  };

  useEffect(() => {
    fetchLinks(1);
  }, []); // Run only once on mount

  return {
    // State
    links,
    summary,
    pagination,
    loading,
    error,
    currentPage,
    searchQuery,
    
    // Actions
    createLink,
    updateLink,
    deleteLink,
    toggleLinkStatus,
    refreshLinks: () => fetchLinks(currentPage, searchQuery),
    searchLinks,
    goToPage,
    
    // Helper functions
    getLinkByShortCode,
    getLinkById,
    formatNumber,
    formatDate,
    getRelativeTime,
    
    // Derived state
    hasLinks: links.length > 0,
    totalLinks: links.length,
    activeLinksCount: links.filter(link => link.isActive).length,
    expiredLinksCount: links.filter(link => 
      link.expiresAt && new Date(link.expiresAt) < new Date()
    ).length,
  };
};