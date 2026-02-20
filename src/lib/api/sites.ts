// src/lib/api/sites.ts
import { apiRequest } from '../api';

export const sitesAPI = {
  // Get site settings
  getSettings: async () => {
    try {
      const response = await apiRequest('GET', '/api/sites/settings');
      return {
        success: response?.success !== false,
        settings: response?.settings || {
          domain: 'your-site.pages.dev',
          status: 'live',
          publishedAt: new Date().toISOString(),
          performance: 85,
          seo: 78
        },
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch site settings',
        settings: null
      };
    }
  },

  // Publish site
  publishSite: async (siteId: string, options: { 
    type?: 'standard' | 'vercel' | 'export';
    pages?: string[];
    domain?: string;
  }) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/publish`, options);
      return {
        success: response?.success !== false,
        url: response?.url || `https://${options.domain || 'your-site.pages.dev'}`,
        deploymentId: response?.deploymentId,
        error: response?.error,
        message: response?.message
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to publish site'
      };
    }
  },

  // Deploy to Vercel
  deployToVercel: async (siteId: string, config?: any) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/deploy/vercel`, config);
      return {
        success: response?.success !== false,
        deploymentUrl: response?.deploymentUrl,
        vercelProjectId: response?.vercelProjectId,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to deploy to Vercel'
      };
    }
  },

  // Export static files
  exportStatic: async (siteId: string) => {
    try {
      const response = await fetch(`/api/sites/${siteId}/export`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Accept': 'application/zip'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to export: ${response.status}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `site-${siteId}-export.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to export static files'
      };
    }
  },

  // Get deployment status
  getDeploymentStatus: async (deploymentId: string) => {
    try {
      const response = await apiRequest('GET', `/api/sites/deployments/${deploymentId}`);
      return {
        success: response?.success !== false,
        status: response?.status || 'pending',
        url: response?.url,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to get deployment status'
      };
    }
  },

  // Custom domain
  addCustomDomain: async (siteId: string, domain: string) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/domains`, { domain });
      return {
        success: response?.success !== false,
        verification: response?.verification,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to add custom domain'
      };
    }
  },

  verifyDomain: async (siteId: string, domain: string) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/domains/${domain}/verify`);
      return {
        success: response?.success !== false,
        verified: response?.verified || false,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to verify domain'
      };
    }
  },

  // SSL certificate
  provisionSSL: async (siteId: string, domain: string) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/ssl/${domain}`);
      return {
        success: response?.success !== false,
        status: response?.status || 'provisioning',
        expiresAt: response?.expiresAt,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to provision SSL certificate'
      };
    }
  },

  // Analytics
  getSiteAnalytics: async (siteId: string, period: string = '30d') => {
    try {
      const response = await apiRequest('GET', `/api/sites/${siteId}/analytics?period=${period}`);
      return {
        success: response?.success !== false,
        analytics: response?.analytics || {
          views: 0,
          visitors: 0,
          pageViews: 0,
          bounceRate: 0,
          avgSessionDuration: 0
        },
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch site analytics'
      };
    }
  },

  // Sitemap
  generateSitemap: async (siteId: string) => {
    try {
      const response = await apiRequest('POST', `/api/sites/${siteId}/sitemap`);
      return {
        success: response?.success !== false,
        sitemapUrl: response?.sitemapUrl,
        count: response?.count || 0,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate sitemap'
      };
    }
  },

  // Robots.txt
  updateRobotsTxt: async (siteId: string, content: string) => {
    try {
      const response = await apiRequest('PUT', `/api/sites/${siteId}/robots.txt`, { content });
      return {
        success: response?.success !== false,
        url: response?.url,
        error: response?.error
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update robots.txt'
      };
    }
  }
};