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

  // Page Info Bar
  const PageInfoBar = () => (
    <div className="bg-white border-b border-gray-200 py-2 px-4 sm:px-6 lg:px-8 sticky top-0 z-50 backdrop-blur-md bg-white/80">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>
          
          <div className="flex items-center gap-2">
            {templateCategory === 'portfolio' && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
                  <Briefcase className="w-3.5 h-3.5 text-purple-600" />
                </div>
                <span className="font-medium text-gray-900">Portfolio</span>
              </div>
            )}
            {templateCategory === 'business' && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                  <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900">Business Card</span>
              </div>
            )}
            {templateCategory === 'blog' && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center">
                  <BookOpen className="w-3.5 h-3.5 text-green-600" />
                </div>
                <span className="font-medium text-gray-900">Blog</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {page.views > 0 && (
            <div className="flex items-center gap-1 text-gray-500">
              <Eye className="w-4 h-4" />
              <span className="text-xs">{page.views} views</span>
            </div>
          )}
          {page.publishedAt && (
            <div className="flex items-center gap-1 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span className="text-xs">{new Date(page.publishedAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </div>

      {/* Debug Panel */}
      {showDebug && (
        <div className="max-w-7xl mx-auto mt-2 p-4 bg-gray-900 text-gray-100 rounded-lg overflow-auto">
          <h3 className="text-sm font-semibold mb-2 text-yellow-400">🔍 Debug Information</h3>
          <div className="space-y-2 text-xs">
            <div><span className="text-gray-400">Page ID:</span> {page._id || page.id}</div>
            <div><span className="text-gray-400">Template:</span> {templateCategory} ({page.template?.name})</div>
            <div><span className="text-gray-400">Content Keys:</span> {Object.keys(templateContent).join(', ')}</div>
            <div className="mt-2">
              <details>
                <summary className="cursor-pointer text-yellow-400">View Raw Content</summary>
                <pre className="mt-2 p-2 bg-gray-800 rounded overflow-auto max-h-96">
                  {JSON.stringify(templateContent, null, 2)}
                </pre>
              </details>
            </div>
          </div>
        </div>
      )}
    </div>
  );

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
      <PageInfoBar />
      {renderTemplate()}
    </div>
  );
};

export default PageViewer;