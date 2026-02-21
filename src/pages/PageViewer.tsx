// src/pages/PageViewer.jsx - UPDATED
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { pagesAPI } from '@/lib/api';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import PortfolioTemplate from '@/components/templates/portfolio/PortfolioTemplate';
import BusinessCardTemplate from '@/components/templates/business/BusinessCardTemplate';
import BlogTemplate from '@/components/templates/blog/BlogTemplate';
import { Eye, Lock, Globe, Calendar, User, ArrowLeft, CreditCard, Briefcase, BookOpen, Bug } from 'lucide-react';

const PageViewer = () => {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(null);
  const [error, setError] = useState(null);
  const [password, setPassword] = useState('');
  const [requiresPassword, setRequiresPassword] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  useEffect(() => {
    loadPublicPage();
  }, [pageId]);

  const loadPublicPage = async (passwordAttempt = null) => {
    setLoading(true);
    try {
      console.log('📥 Loading page with ID:', pageId);
      
      const result = await pagesAPI.getPublicPage(pageId, {
        preview: false,
        password: passwordAttempt
      });

      console.log('📄 Page data received:', result);

      if (result.error?.includes('password') || result.requiresPassword) {
        setRequiresPassword(true);
        setError('This page is password protected');
      } else if (result.error) {
        setError(result.error);
        toast.error(result.error);
      } else {
        console.log('📦 Page content structure:', {
          hasContent: !!result.content,
          contentKeys: result.content ? Object.keys(result.content) : [],
          templateCategory: result.template?.category,
          pageCategory: result.category,
          pageId: result._id || result.id
        });
        
        setPage(result);
        setRequiresPassword(false);
        setError(null);
        
        // Track view
        await pagesAPI.trackPageEvent(pageId, 'view', {
          referrer: document.referrer,
          userAgent: navigator.userAgent
        });
      }
    } catch (error) {
      console.error('❌ Failed to load page:', error);
      setError('Failed to load page');
      toast.error('Failed to load page');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    loadPublicPage(password);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (requiresPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-purple-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Password Protected</h1>
            <p className="text-gray-600">This page is private. Enter the password to view it.</p>
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
              autoFocus
            />
            <button type="submit" className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              View Page
            </button>
          </form>
          {error && <p className="mt-4 text-sm text-red-600 text-center">{error}</p>}
        </div>
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
          <p className="text-gray-600 mb-6">
            {error || "The page you're looking for doesn't exist or hasn't been published yet."}
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Get template category
  const templateCategory = page.template?.category?.toLowerCase() || page.category?.toLowerCase() || 'portfolio';
  
  // Prepare content for the template
  const templateContent = page.content || {};
  
  // For blog template, ensure we have the correct structure
  const blogContent = {
    blog_header: templateContent.blog_header || templateContent.header || {},
    blog_hero: templateContent.blog_hero || templateContent.hero || {},
    blog_posts: templateContent.blog_posts || templateContent.posts || {},
    single_post_features: templateContent.single_post_features || {},
    author_info: templateContent.author_info || {},
    newsletter_section: templateContent.newsletter_section || {},
    sidebar_widgets: templateContent.sidebar_widgets || {},
    blog_footer: templateContent.blog_footer || templateContent.footer || {},
    theme_settings: templateContent.theme_settings || {},
    analytics_settings: templateContent.analytics_settings || {},
    performance_settings: templateContent.performance_settings || {}
  };

  console.log('🎯 Template props prepared:', {
    category: templateCategory,
    contentKeys: Object.keys(blogContent),
    pageId: page._id || page.id
  });


  // Render the appropriate template
  const renderTemplate = () => {
    const templateProps = {
      content: templateCategory === 'blog' ? blogContent : templateContent,
      customization: page.customization || {},
      isPreview: false,
      page: page // Pass the entire page object
    };

    switch (templateCategory) {
      case 'portfolio':
        return <PortfolioTemplate {...templateProps} />;
      case 'business':
        return <BusinessCardTemplate {...templateProps} />;
      case 'blog':
        return <BlogTemplate {...templateProps} />;
      default:
        return (
          <div className="min-h-screen bg-white p-8">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{page.title || 'Your Page'}</h1>
              <p className="text-xl text-gray-600">Template: {templateCategory} (Coming Soon)</p>
              <pre className="mt-8 p-4 bg-gray-100 rounded-lg overflow-auto text-xs">
                {JSON.stringify(templateContent, null, 2)}
              </pre>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      
      {renderTemplate()}
    </div>
  );
};

export default PageViewer;