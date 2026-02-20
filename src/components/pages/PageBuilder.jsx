// src/components/pages/PageBuilder.jsx - IMPROVED WITH DARK/LIGHT MODE AND SLUG EDITING
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  ChevronLeft, Save, Globe, Eye, EyeOff, 
  Smartphone, Monitor, Tablet, Settings, 
  Palette, FileText, Sparkles, Layout, Type,
  X, Maximize2, Minimize2, RefreshCw, Moon,
  Sun, Code, Smartphone as MobileIcon, Laptop,
  Tablet as TabletIcon, Check, AlertCircle,
  Download, Copy, ExternalLink, RotateCcw, Edit
} from 'lucide-react';
import { pagesAPI } from '../../lib/api';
import TemplateSelector from './TemplateSelector';
import PagePreview from './PagePreview';
import LoadingSpinner from '../ui/LoadingSpinner';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// Import template-specific editors
import PortfolioEditor from '../templates/portfolio/PortfolioEditor';
import BusinessEditor from '../templates/business/BusinessCardEditor';
import BlogEditor from '../templates/blog/BlogEditor';

// Slug Editor Component - UPDATED
const SlugEditor = ({ page, onSlugChange, isDark }) => {
  const [slug, setSlug] = useState(page?.slug || '');
  const [isEditing, setIsEditing] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [slugStatus, setSlugStatus] = useState({
    available: true,
    message: '',
    checking: false
  });
  const [originalSlug] = useState(page?.slug || '');

  const checkSlugAvailability = async (newSlug) => {
    if (!newSlug || newSlug === originalSlug) {
      setSlugStatus({ available: true, message: '', checking: false });
      return;
    }

    setIsChecking(true);
    setSlugStatus({ ...slugStatus, checking: true });

    try {
      const result = await pagesAPI.checkSlugAvailability(newSlug);
      
      if (result.success) {
        setSlugStatus({
          available: result.available,
          message: result.message || (result.available ? 'Slug is available!' : 'Slug is already taken'),
          checking: false
        });
      } else {
        setSlugStatus({
          available: false,
          message: 'Error checking slug availability',
          checking: false
        });
      }
    } catch (error) {
      setSlugStatus({
        available: false,
        message: 'Failed to check slug',
        checking: false
      });
    } finally {
      setIsChecking(false);
    }
  };

  const handleSlugChange = (e) => {
    const newSlug = e.target.value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    setSlug(newSlug);
    
    const timeoutId = setTimeout(() => {
      checkSlugAvailability(newSlug);
    }, 500);

    return () => clearTimeout(timeoutId);
  };

  const handleSave = async () => {
    if (!slug || slug === originalSlug) {
      setIsEditing(false);
      return;
    }

    if (!slugStatus.available) {
      toast.error('Please choose an available slug');
      return;
    }

    try {
      // FIXED: Send slug as top-level field, not nested in settings
      const result = await pagesAPI.updatePageSettings(page._id, {
        slug: slug  // Direct top-level field
      });

      if (result.success) {
        toast.success('Page URL updated successfully!');
        onSlugChange(slug);
        setIsEditing(false);
      } else {
        toast.error(result.error || 'Failed to update slug');
      }
    } catch (error) {
      toast.error('Error updating page URL');
    }
  };

  const handleCancel = () => {
    setSlug(originalSlug);
    setIsEditing(false);
    setSlugStatus({ available: true, message: '', checking: false });
  };

  if (!isEditing) {
    return (
      <div className="flex items-center gap-2">
        <div className={cn(
          "text-xs flex items-center gap-1",
          isDark ? "text-gray-400" : "text-gray-500"
        )}>
          <Globe className="w-3 h-3" />
          <span>/m/{page?.slug}</span>
          {page?.isPublished && (
            <button
              onClick={() => {
                const url = `${window.location.origin}/m/${page.slug}`;
                navigator.clipboard.writeText(url);
                toast.success('Page URL copied to clipboard!');
              }}
              className={cn(
                "ml-1 p-0.5 rounded transition-colors",
                isDark 
                  ? "hover:text-white hover:bg-gray-700" 
                  : "hover:text-gray-900 hover:bg-gray-100"
              )}
              title="Copy URL"
            >
              <Copy className="w-3 h-3" />
            </button>
          )}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsEditing(true)}
          className={cn(
            "p-0.5 rounded transition-colors",
            isDark 
              ? "text-gray-400 hover:text-white hover:bg-gray-700" 
              : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
          )}
          title="Edit URL"
        >
          <Edit className="w-3 h-3" />
        </motion.button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <span className={cn(
          "text-xs",
          isDark ? "text-gray-500" : "text-gray-500"
        )}>
          /m/
        </span>
        <div className="relative">
          <input
            type="text"
            value={slug}
            onChange={handleSlugChange}
            className={cn(
              "w-32 px-2 py-0.5 text-xs rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
              isDark 
                ? "bg-gray-800 border-gray-700 text-white" 
                : "bg-white border-gray-200 text-gray-900",
              slugStatus.message && !slugStatus.available && "border-red-500 focus:ring-red-500",
              slugStatus.available && slug !== originalSlug && "border-green-500 focus:ring-green-500"
            )}
            autoFocus
            placeholder="enter-slug"
          />
          
          {slug !== originalSlug && (
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
              {isChecking ? (
                <RefreshCw className={cn(
                  "w-3 h-3 animate-spin",
                  isDark ? "text-gray-400" : "text-gray-500"
                )} />
              ) : slugStatus.available ? (
                <Check className="w-3 h-3 text-green-500" />
              ) : (
                <AlertCircle className="w-3 h-3 text-red-500" />
              )}
            </div>
          )}
        </div>
      </div>

      {slugStatus.message && slug !== originalSlug && (
        <span className={cn(
          "text-[10px]",
          slugStatus.available ? "text-green-500" : "text-red-500"
        )}>
          {slugStatus.message}
        </span>
      )}

      <div className="flex items-center gap-0.5">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={!slugStatus.available || slug === originalSlug || isChecking}
          className={cn(
            "p-0.5 rounded transition-colors",
            slugStatus.available && slug !== originalSlug && !isChecking
              ? isDark
                ? "text-green-400 hover:text-green-300 hover:bg-gray-700"
                : "text-green-600 hover:text-green-700 hover:bg-gray-100"
              : isDark
                ? "text-gray-600 cursor-not-allowed"
                : "text-gray-400 cursor-not-allowed"
          )}
          title="Save slug"
        >
          <Save className="w-3 h-3" />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCancel}
          className={cn(
            "p-0.5 rounded transition-colors",
            isDark 
              ? "text-gray-400 hover:text-white hover:bg-gray-700" 
              : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
          )}
          title="Cancel"
        >
          <X className="w-3 h-3" />
        </motion.button>
      </div>
    </div>
  );
};

// Custom hook for theme detection
const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkTheme();

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkTheme();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    const handleThemeChange = () => checkTheme();
    window.addEventListener('themechange', handleThemeChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('themechange', handleThemeChange);
    };
  }, []);

  return isDark;
};

const PageBuilder = () => {
  const isDark = useTheme();
  const { pageId } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(null);
  const [template, setTemplate] = useState(null);
  const [content, setContent] = useState({});
  const [customization, setCustomization] = useState({});
  const [isEditing, setIsEditing] = useState(true);
  const [activeTab, setActiveTab] = useState('content');
  const [viewMode, setViewMode] = useState('desktop');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showDeviceFrame, setShowDeviceFrame] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Device configurations
  const devices = {
    desktop: {
      name: 'Desktop',
      icon: Monitor,
      width: '100%',
      height: 'auto',
      minWidth: '1024px'
    },
    tablet: {
      name: 'Tablet',
      icon: TabletIcon,
      width: '768px',
      height: '1024px',
      minWidth: '768px'
    },
    mobile: {
      name: 'Mobile',
      icon: MobileIcon,
      width: '375px',
      height: '667px',
      minWidth: '375px'
    }
  };

  useEffect(() => {
    const loadPage = async () => {
      if (pageId) {
        try {
          const result = await pagesAPI.getPage(pageId);
          if (result.success && result.page) {
            setPage(result.page);
            setContent(result.page.content || {});
            setCustomization(result.page.customization || {});
            setTemplate(result.page.template);
          } else {
            toast.error(result.error || 'Failed to load page');
            navigate('/dashboard/pages');
          }
        } catch (error) {
          toast.error('Error loading page');
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    loadPage();
  }, [pageId, navigate]);

  const handleContentUpdate = (newContent) => {
    setContent(newContent);
  };

  const handleSave = async () => {
    if (!pageId) return;
    
    setSaving(true);
    try {
      const result = await pagesAPI.updatePageContent(pageId, {
        content,
        customization,
        title: page?.title
      });

      if (result.success) {
        setPage(result.page);
        toast.success('Page saved successfully');
      }
    } catch (error) {
      toast.error('Error saving page');
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageId) return;
    
    try {
      const result = await pagesAPI.publishPage(pageId, !page?.isPublished);
      if (result.success) {
        setPage(result.page);
        toast.success(result.page.isPublished ? 'Page published!' : 'Page unpublished');
      }
    } catch (error) {
      toast.error('Error updating page status');
    }
  };

  const handleResetZoom = () => {
    setZoomLevel(100);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 25));
  };

  const copyPageUrl = () => {
    if (page?.isPublished && page?.slug) {
      const url = `${window.location.origin}/m/${page.slug}`;
      navigator.clipboard.writeText(url);
      toast.success('Page URL copied to clipboard!');
    }
  };

  const handleSlugChange = (newSlug) => {
    setPage({ ...page, slug: newSlug });
  };

  // Template-specific content editor
  const renderContentEditor = () => {
    if (!template && !page?.template) {
      return (
        <div className={cn(
          "text-center py-12 rounded-xl border",
          isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
        )}>
          <Layout className={cn(
            "w-12 h-12 mx-auto mb-4",
            isDark ? "text-gray-600" : "text-gray-400"
          )} />
          <h3 className={cn(
            "text-lg font-medium mb-2",
            isDark ? "text-white" : "text-gray-900"
          )}>No template selected</h3>
          <p className={cn(
            "mb-4",
            isDark ? "text-gray-400" : "text-gray-600"
          )}>Please select a template to start editing</p>
        </div>
      );
    }

    const templateData = template || page?.template;
    const templateCategory = templateData?.category?.toLowerCase();

    switch (templateCategory) {
      case 'portfolio':
        return (
          <PortfolioEditor
            content={content}
            onContentChange={handleContentUpdate}
            isDark={isDark}
          />
        );
      case 'business':
        return <BusinessEditor content={content} onContentChange={handleContentUpdate} isDark={isDark} />;
      case 'blog':
        return <BlogEditor content={content} onContentChange={handleContentUpdate} isDark={isDark} />;
      default:
        return (
          <div className={cn(
            "text-center py-12 rounded-xl border",
            isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
          )}>
            <Type className={cn(
              "w-12 h-12 mx-auto mb-4",
              isDark ? "text-gray-600" : "text-gray-400"
            )} />
            <h3 className={cn(
              "text-lg font-medium mb-2",
              isDark ? "text-white" : "text-gray-900"
            )}>Editor not available</h3>
            <p className={cn(
              isDark ? "text-gray-400" : "text-gray-600"
            )}>
              The editor for {templateData?.category || 'this template'} is coming soon.
            </p>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className={cn(
        "min-h-screen flex items-center justify-center",
        isDark ? "bg-gray-900" : "bg-gray-50"
      )}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // If no page and no template, show template selector
  if (!page && !template) {
    return <TemplateSelector />;
  }

  // If no page but template selected, create new page
  if (!page && template) {
    return (
      <div className={cn(
        "min-h-screen p-6",
        isDark ? "bg-gray-900" : "bg-gray-50"
      )}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => navigate('/dashboard/pages')}
              className={cn(
                "flex items-center gap-1 mb-4 transition-colors",
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"
              )}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back to Pages</span>
            </button>
            <h1 className={cn(
              "text-3xl font-bold mb-2",
              isDark ? "text-white" : "text-gray-900"
            )}>
              Create {template.name} Page
            </h1>
            <p className={isDark ? "text-gray-400" : "text-gray-600"}>
              Fill in the content below to create your page
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {template.category?.toLowerCase() === 'portfolio' ? (
              <PortfolioEditor
                content={content}
                onContentChange={handleContentUpdate}
                isDark={isDark}
              />
            ) : (
              <div className={cn(
                "rounded-xl border p-8 text-center",
                isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
              )}>
                <Type className={cn(
                  "w-12 h-12 mx-auto mb-4",
                  isDark ? "text-gray-600" : "text-gray-400"
                )} />
                <h3 className={cn(
                  "text-lg font-medium mb-2",
                  isDark ? "text-white" : "text-gray-900"
                )}>
                  {template.category} Template
                </h3>
                <p className={isDark ? "text-gray-400" : "text-gray-600"}>
                  Editor for this template is coming soon. You can still create the page and edit it later.
                </p>
              </div>
            )}
            
            <div className={cn(
              "flex justify-end gap-3 pt-6 border-t",
              isDark ? "border-gray-800" : "border-gray-200"
            )}>
              <button
                onClick={() => navigate('/dashboard/pages')}
                className={cn(
                  "px-4 py-2 rounded-lg border transition-colors",
                  isDark 
                    ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                )}
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    const result = await pagesAPI.createPage({
                      title: `My ${template.name} Page`,
                      templateId: template._id,
                      slug: template.name.toLowerCase().replace(/\s+/g, '-'),
                      content
                    });
                    
                    if (result.success) {
                      toast.success('Page created successfully!');
                      navigate(`/dashboard/pages/edit/${result.page._id}`);
                    }
                  } catch (error) {
                    toast.error('Failed to create page');
                  }
                }}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Create Page
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Main editor view for existing page
  const currentDevice = devices[viewMode] || devices.desktop;

  return (
    <div className={cn(
      "h-screen flex flex-col overflow-hidden",
      isDark ? "bg-gray-900" : "bg-gray-50"
    )}>
      {/* Header */}
      <header className={cn(
        "border-b flex-shrink-0",
        isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      )}>
        <div className="px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Left section - Page info with Slug Editor */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard/pages')}
                className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  isDark 
                    ? "text-gray-400 hover:text-white hover:bg-gray-700" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
                title="Back to pages"
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              
              <div className={cn("w-px h-5", isDark ? "bg-gray-700" : "bg-gray-200")} />
              
              <div>
                <h1 className={cn(
                  "text-sm font-medium",
                  isDark ? "text-white" : "text-gray-900"
                )}>
                  {page?.title || 'Untitled Page'}
                </h1>
                
                {/* Replace the old URL display with SlugEditor */}
                <SlugEditor 
                  page={page}
                  onSlugChange={handleSlugChange}
                  isDark={isDark}
                />
              </div>
              
              <span className={cn(
                "px-2 py-0.5 text-xs font-medium rounded-full",
                page?.isPublished 
                  ? isDark
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-green-100 text-green-800 border border-green-200"
                  : isDark
                    ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                    : "bg-yellow-100 text-yellow-800 border border-yellow-200"
              )}>
                {page?.isPublished ? 'Published' : 'Draft'}
              </span>
            </div>

            {/* Right section - Controls (unchanged) */}
            <div className="flex items-center gap-2">
              {/* Device selector */}
              <div className={cn(
                "flex items-center border rounded-lg overflow-hidden",
                isDark ? "border-gray-700" : "border-gray-200"
              )}>
                {Object.entries(devices).map(([key, device]) => {
                  const Icon = device.icon;
                  const isActive = viewMode === key;
                  
                  return (
                    <motion.button
                      key={key}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setViewMode(key)}
                      className={cn(
                        "p-1.5 transition-all",
                        isActive
                          ? isDark
                            ? "bg-gray-700 text-white"
                            : "bg-gray-200 text-gray-900"
                          : isDark
                            ? "text-gray-400 hover:text-white hover:bg-gray-700"
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                      )}
                      title={`${device.name} view`}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.button>
                  );
                })}
              </div>

              {/* Device frame toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowDeviceFrame(!showDeviceFrame)}
                className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  showDeviceFrame
                    ? isDark
                      ? "bg-gray-700 text-white"
                      : "bg-gray-200 text-gray-900"
                    : isDark
                      ? "text-gray-400 hover:text-white hover:bg-gray-700"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                )}
                title={showDeviceFrame ? "Hide device frame" : "Show device frame"}
              >
                <Code className="w-4 h-4" />
              </motion.button>

              {/* Zoom controls */}
              <div className={cn(
                "flex items-center border rounded-lg overflow-hidden",
                isDark ? "border-gray-700" : "border-gray-200"
              )}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleZoomOut}
                  className={cn(
                    "p-1.5 transition-colors",
                    isDark 
                      ? "text-gray-400 hover:text-white hover:bg-gray-700" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                  )}
                  disabled={zoomLevel <= 25}
                >
                  <Minimize2 className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleResetZoom}
                  className={cn(
                    "px-2 py-1.5 text-xs font-medium transition-colors border-l border-r",
                    isDark 
                      ? "text-gray-300 hover:text-white hover:bg-gray-700 border-gray-700" 
                      : "text-gray-700 hover:text-gray-900 hover:bg-gray-100 border-gray-200"
                  )}
                >
                  {zoomLevel}%
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleZoomIn}
                  className={cn(
                    "p-1.5 transition-colors",
                    isDark 
                      ? "text-gray-400 hover:text-white hover:bg-gray-700" 
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                  )}
                  disabled={zoomLevel >= 200}
                >
                  <Maximize2 className="w-4 h-4" />
                </motion.button>
              </div>

              <div className={cn("w-px h-5", isDark ? "bg-gray-700" : "bg-gray-200")} />

              {/* Edit/Preview toggle */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsEditing(!isEditing)}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-lg flex items-center gap-2 transition-all",
                  isEditing 
                    ? isDark
                      ? "bg-gray-700 text-white hover:bg-gray-600"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                    : "bg-primary text-white hover:bg-primary/90"
                )}
              >
                {isEditing ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {isEditing ? 'Preview' : 'Edit'}
              </motion.button>

              {/* Save button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                disabled={saving}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-lg flex items-center gap-2 transition-all",
                  isDark
                    ? "bg-gray-700 text-white hover:bg-gray-600"
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300",
                  saving && "opacity-50 cursor-not-allowed"
                )}
              >
                {saving ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {saving ? 'Saving...' : 'Save'}
              </motion.button>

              {/* Publish/Unpublish button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePublish}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-lg flex items-center gap-2 transition-all",
                  page?.isPublished
                    ? isDark
                      ? "bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30"
                      : "bg-yellow-500 text-white hover:bg-yellow-600"
                    : "bg-green-600 text-white hover:bg-green-700"
                )}
              >
                <Globe className="w-4 h-4" />
                {page?.isPublished ? 'Unpublish' : 'Publish'}
              </motion.button>

              {/* Fullscreen toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFullscreen(!isFullscreen)}
                className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  isDark 
                    ? "text-gray-400 hover:text-white hover:bg-gray-700" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
                title={isFullscreen ? "Exit fullscreen" : "Fullscreen preview"}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </motion.button>
            </div>
          </div>

          {/* Tabs - unchanged */}
          <div className="flex items-center gap-1 mt-2 pt-2 border-t overflow-x-auto scrollbar-hide">
            {[
              { id: 'content', icon: Layout, label: 'Content' },
              { id: 'design', icon: Palette, label: 'Design' },
              { id: 'seo', icon: FileText, label: 'SEO' },
              { id: 'settings', icon: Settings, label: 'Settings' }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-2 whitespace-nowrap transition-all",
                    isActive
                      ? isDark
                        ? "bg-gray-700 text-white"
                        : "bg-gray-200 text-gray-900"
                      : isDark
                        ? "text-gray-400 hover:text-white hover:bg-gray-700"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content - unchanged */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence>
          {isEditing && !isFullscreen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className={cn(
                "w-80 border-r overflow-y-auto flex-shrink-0",
                isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              )}
            >
              <div className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className={cn(
                    "w-4 h-4",
                    isDark ? "text-primary-400" : "text-primary"
                  )} />
                  <h2 className={cn(
                    "text-sm font-semibold",
                    isDark ? "text-white" : "text-gray-900"
                  )}>Content Editor</h2>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full ml-auto",
                    isDark 
                      ? "bg-gradient-to-r from-purple-900/30 to-pink-900/30 text-purple-300" 
                      : "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700"
                  )}>
                    {template?.category || page?.template?.category || 'Template'}
                  </span>
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'content' && renderContentEditor()}
                    {activeTab === 'design' && (
                      <div className="space-y-4">
                        <div className={cn(
                          "rounded-lg border p-4",
                          isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
                        )}>
                          <h3 className={cn(
                            "text-sm font-medium mb-3",
                            isDark ? "text-white" : "text-gray-900"
                          )}>Theme Settings</h3>
                          <div className="space-y-3">
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Theme Mode</label>
                              <select
                                value={customization.theme || 'light'}
                                onChange={(e) => setCustomization({ ...customization, theme: e.target.value })}
                                className={cn(
                                  "w-full px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
                                  isDark 
                                    ? "bg-gray-800 border-gray-700 text-white" 
                                    : "bg-white border-gray-200 text-gray-900"
                                )}
                              >
                                <option value="light">Light</option>
                                <option value="dark">Dark</option>
                                <option value="system">System</option>
                              </select>
                            </div>
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Primary Color</label>
                              <div className="flex gap-2">
                                <input
                                  type="color"
                                  value={customization.primaryColor || '#7c3aed'}
                                  onChange={(e) => setCustomization({ ...customization, primaryColor: e.target.value })}
                                  className={cn(
                                    "w-8 h-8 rounded border cursor-pointer",
                                    isDark ? "border-gray-700" : "border-gray-200"
                                  )}
                                />
                                <input
                                  type="text"
                                  value={customization.primaryColor || '#7c3aed'}
                                  onChange={(e) => setCustomization({ ...customization, primaryColor: e.target.value })}
                                  className={cn(
                                    "flex-1 px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
                                    isDark 
                                      ? "bg-gray-800 border-gray-700 text-white" 
                                      : "bg-white border-gray-200 text-gray-900"
                                  )}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === 'seo' && (
                      <div className="space-y-4">
                        <div className={cn(
                          "rounded-lg border p-4",
                          isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
                        )}>
                          <h3 className={cn(
                            "text-sm font-medium mb-3",
                            isDark ? "text-white" : "text-gray-900"
                          )}>SEO Settings</h3>
                          <div className="space-y-3">
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Meta Title</label>
                              <input
                                type="text"
                                value={page?.seo?.title || ''}
                                onChange={(e) => setPage({ ...page, seo: { ...page?.seo, title: e.target.value } })}
                                className={cn(
                                  "w-full px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
                                  isDark 
                                    ? "bg-gray-800 border-gray-700 text-white" 
                                    : "bg-white border-gray-200 text-gray-900"
                                )}
                              />
                            </div>
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Meta Description</label>
                              <textarea
                                value={page?.seo?.description || ''}
                                onChange={(e) => setPage({ ...page, seo: { ...page?.seo, description: e.target.value } })}
                                rows={3}
                                className={cn(
                                  "w-full px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary resize-none",
                                  isDark 
                                    ? "bg-gray-800 border-gray-700 text-white" 
                                    : "bg-white border-gray-200 text-gray-900"
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === 'settings' && (
                      <div className="space-y-4">
                        <div className={cn(
                          "rounded-lg border p-4",
                          isDark ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
                        )}>
                          <h3 className={cn(
                            "text-sm font-medium mb-3",
                            isDark ? "text-white" : "text-gray-900"
                          )}>Page Settings</h3>
                          <div className="space-y-3">
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Page Title</label>
                              <input
                                type="text"
                                value={page?.title || ''}
                                onChange={(e) => setPage({ ...page, title: e.target.value })}
                                className={cn(
                                  "w-full px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
                                  isDark 
                                    ? "bg-gray-800 border-gray-700 text-white" 
                                    : "bg-white border-gray-200 text-gray-900"
                                )}
                              />
                            </div>
                            <div>
                              <label className={cn(
                                "block text-xs mb-1",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>URL Slug</label>
                              <div className="flex items-center gap-1">
                                <span className={cn(
                                  "text-xs",
                                  isDark ? "text-gray-500" : "text-gray-500"
                                )}>/m/</span>
                                <input
                                  type="text"
                                  value={page?.slug || ''}
                                  onChange={(e) => setPage({ ...page, slug: e.target.value })}
                                  className={cn(
                                    "flex-1 px-2 py-1.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary",
                                    isDark 
                                      ? "bg-gray-800 border-gray-700 text-white" 
                                      : "bg-white border-gray-200 text-gray-900"
                                  )}
                                />
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={cn(
                                "text-xs",
                                isDark ? "text-gray-400" : "text-gray-600"
                              )}>Password Protected</span>
                              <input
                                type="checkbox"
                                checked={page?.settings?.passwordProtection?.enabled || false}
                                onChange={(e) => setPage({ 
                                  ...page, 
                                  settings: { 
                                    ...page?.settings, 
                                    passwordProtection: { 
                                      ...page?.settings?.passwordProtection,
                                      enabled: e.target.checked 
                                    }
                                  } 
                                })}
                                className="rounded border-gray-300 text-primary focus:ring-primary"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Preview Area - unchanged */}
        <div className={cn(
          "flex-1 overflow-auto transition-all",
          isFullscreen ? "fixed inset-0 z-50" : ""
        )}>
          <div className="min-h-full flex items-start justify-center p-4">
            <motion.div 
              layout
              transition={{ type: "spring", damping: 20 }}
              style={{
                transform: `scale(${zoomLevel / 100})`,
                transformOrigin: 'top center'
              }}
            >
              {/* Device Frame */}
              {showDeviceFrame ? (
                <div className={cn(
                  "relative rounded-2xl overflow-hidden shadow-2xl transition-all",
                  viewMode === 'mobile' && "border-8",
                  viewMode === 'tablet' && "border-8",
                  isDark ? "border-gray-700" : "border-gray-300"
                )}>
                  {/* Device Notch (for mobile) */}
                  {viewMode === 'mobile' && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-b-xl z-10 flex items-center justify-center gap-1">
                      <div className="w-8 h-2 bg-gray-800 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                    </div>
                  )}
                  
                  {/* Preview Container */}
                  <div 
                    className="bg-white overflow-auto"
                    style={{
                      width: currentDevice.width,
                      height: currentDevice.height,
                      minWidth: currentDevice.minWidth
                    }}
                  >
                    <PagePreview
                      page={page}
                      content={content}
                      customization={customization}
                      isEditing={isEditing}
                      template={template || page?.template}
                      isDark={isDark}
                    />
                  </div>

                  {/* Device Home Button (for mobile) */}
                  {viewMode === 'mobile' && (
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gray-800 border-2 border-gray-600 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                    </div>
                  )}
                </div>
              ) : (
                // No frame - just the preview
                <div 
                  className="bg-white shadow-lg rounded-lg overflow-hidden"
                  style={{
                    width: currentDevice.width,
                    height: currentDevice.height,
                    minWidth: currentDevice.minWidth
                  }}
                >
                  <PagePreview
                    page={page}
                    content={content}
                    customization={customization}
                    isEditing={isEditing}
                    template={template || page?.template}
                    isDark={isDark}
                  />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Fullscreen close button */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => setIsFullscreen(false)}
            className={cn(
              "fixed top-4 right-4 z-50 p-2 rounded-full shadow-lg transition-colors",
              isDark 
                ? "bg-gray-800 text-white hover:bg-gray-700" 
                : "bg-white text-gray-900 hover:bg-gray-100"
            )}
          >
            <X className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PageBuilder;