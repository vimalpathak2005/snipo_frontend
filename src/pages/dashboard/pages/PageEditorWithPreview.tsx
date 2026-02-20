// src/pages/dashboard/pages/PageEditorWithPreview.tsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Loader2, AlertCircle, ArrowLeft, RefreshCw 
} from 'lucide-react';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';
import { PortfolioEditorWithPreview } from '@/components/PortfolioEditorWithPreview';

export function PageEditorWithPreview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pageData, setPageData] = useState<any>(null);

  const fetchPage = async () => {
    if (!id) {
      setError('Page ID is missing');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching page with ID:', id);
      const response = await pagesAPI.getPage(id);
      console.log('Page API Response:', response);
      
      if (response.success && response.page) {
        const page = response.page;
        
        // Check if it's a portfolio template
        const isPortfolio = page.template?.name?.toLowerCase().includes('portfolio') || 
                           page.template?.slug?.includes('portfolio') ||
                           page.content?.hero || page.content?.about;
        
        if (isPortfolio) {
          setPageData({
            title: page.title || 'Portfolio',
            slug: page.slug || 'portfolio',
            content: page.content || {},
            customization: page.customization || {},
            settings: page.settings || {},
            isPublished: page.isPublished || false
          });
          toast.success('Portfolio loaded successfully');
        } else {
          setError('This page is not a portfolio. Only portfolio pages are supported in this editor.');
          toast.error('Unsupported page type');
        }
      } else {
        setError(response.error || 'Failed to load page data');
        toast.error('Failed to load page');
      }
    } catch (error: any) {
      console.error('Error fetching page:', error);
      setError(error.message || 'Failed to load page');
      toast.error('Error loading page');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPage();
    }
  }, [id]);

  const handleSave = async (data: any) => {
    if (!id || !pageData) return;
    
    setSaving(true);
    try {
      const updateData = {
        content: data,
        customization: data.customization,
        title: pageData.title,
        slug: pageData.slug
      };
      
      console.log('Saving page data:', updateData);
      const response = await pagesAPI.updatePageContent(id, updateData);
      
      if (response.success) {
        // Update local state
        if (response.page) {
          setPageData(prev => ({
            ...prev,
            content: data,
            customization: data.customization,
            ...response.page
          }));
        }
        toast.success('Portfolio saved successfully');
        return Promise.resolve();
      } else {
        toast.error(response.error || 'Failed to save page');
        return Promise.reject(new Error(response.error));
      }
    } catch (error: any) {
      toast.error('Error saving page: ' + error.message);
      return Promise.reject(error);
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    fetchPage();
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h1 className="text-xl font-bold mb-2">Loading Portfolio Editor</h1>
          <p className="text-gray-600">Fetching portfolio data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center p-8 max-w-md">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Failed to Load Portfolio</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <div className="space-y-3">
            <button
              onClick={handleRetry}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw size={18} />
              Try Again
            </button>
            <button
              onClick={() => navigate('/dashboard/pages')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft size={18} />
              Back to Pages
            </button>
          </div>
        </div>
      </div>
    );
  }

  // No page data
  if (!pageData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center p-8 max-w-md">
          <h1 className="text-2xl font-bold mb-2">Portfolio Not Found</h1>
          <p className="text-gray-600 mb-4">
            The portfolio you're trying to edit doesn't exist.
          </p>
          <button
            onClick={() => navigate('/dashboard/pages')}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Pages
          </button>
        </div>
      </div>
    );
  }

  return (
    <PortfolioEditorWithPreview
      initialData={{
        hero: pageData.content?.hero || {},
        about: pageData.content?.about || {},
        projects: pageData.content?.projects || {},
        contact: pageData.content?.contact || {},
        customization: pageData.customization
      }}
      onSave={handleSave}
      onCancel={() => navigate('/dashboard/pages')}
      isSaving={saving}
      pageTitle={pageData.title}
      pageSlug={pageData.slug}
    />
  );
}