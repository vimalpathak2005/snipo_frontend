// src/components/dashboard/PagesDashboard.jsx - UPDATED WITH SLUG EDITING AND QR CODE
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { 
  Plus, Search, Edit, Eye, Trash2, 
  Copy, Calendar, Users,
  FileText, EyeOff, LayoutTemplate, Globe, Clock,
  Sparkles, TrendingUp, LayoutGrid, List,
  Link2, Check, RefreshCw, X, 
  Palette, Award, ExternalLink,
  ChevronRight, Filter, QrCode,
  Download, Settings, Save
} from 'lucide-react';
import { pagesAPI } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from 'qrcode';
const FRONTEND_URL =  import.meta.env.FRONTEND_URL || 'http://snipzo.drenvsite.com';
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

// Slug Editor Modal Component
const SlugEditorModal = ({ page, isOpen, onClose, onSlugUpdated, isDark }) => {
  const [slug, setSlug] = useState(page?.slug || '');
  const [isChecking, setIsChecking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [slugStatus, setSlugStatus] = useState({
    available: true,
    message: '',
    checking: false
  });

  const checkSlugAvailability = async (newSlug) => {
    if (!newSlug || newSlug === page?.slug) {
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
    if (!slug || slug === page?.slug) {
      onClose();
      return;
    }

    if (!slugStatus.available) {
      toast.error('Please choose an available slug');
      return;
    }

    setIsSaving(true);
    try {
      const result = await pagesAPI.updatePageSettings(page._id, {
        slug: slug
      });

      if (result.success) {
        toast.success('Page URL updated successfully!');
        onSlugUpdated(slug);
        onClose();
      } else {
        toast.error(result.error || 'Failed to update slug');
      }
    } catch (error) {
      toast.error('Error updating page URL');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={cn(
        "sm:max-w-md",
        isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      )}>
        <DialogHeader>
          <DialogTitle className={isDark ? "text-white" : "text-gray-900"}>
            Edit Page URL
          </DialogTitle>
          <DialogDescription className={isDark ? "text-gray-400" : "text-gray-600"}>
            Change the custom URL slug for your page. Make it memorable and SEO-friendly.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className={cn(
              "text-sm font-medium",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>
              Current URL
            </label>
            <div className={cn(
              "p-3 rounded-lg border text-sm font-mono break-all",
              isDark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-600"
            )}>
              {}/m/{page?.slug}
            </div>
          </div>

          <div className="space-y-2">
            <label className={cn(
              "text-sm font-medium",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>
              New URL Slug
            </label>
            <div className="flex items-center gap-2">
              <span className={cn(
                "text-sm",
                isDark ? "text-gray-500" : "text-gray-500"
              )}>
                /m/
              </span>
              <div className="relative flex-1">
                <Input
                  value={slug}
                  onChange={handleSlugChange}
                  placeholder="enter-custom-slug"
                  className={cn(
                    "pr-8",
                    isDark 
                      ? "bg-gray-800 border-gray-700 text-white" 
                      : "bg-white border-gray-200 text-gray-900",
                    slugStatus.message && !slugStatus.available && "border-red-500 focus:ring-red-500",
                    slugStatus.available && slug !== page?.slug && "border-green-500 focus:ring-green-500"
                  )}
                />
                {slug !== page?.slug && (
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    {isChecking ? (
                      <RefreshCw className={cn(
                        "w-4 h-4 animate-spin",
                        isDark ? "text-gray-400" : "text-gray-500"
                      )} />
                    ) : slugStatus.available ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                )}
              </div>
            </div>
            {slugStatus.message && slug !== page?.slug && (
              <p className={cn(
                "text-xs mt-1",
                slugStatus.available ? "text-green-500" : "text-red-500"
              )}>
                {slugStatus.message}
              </p>
            )}
            <p className={cn(
              "text-xs mt-2",
              isDark ? "text-gray-500" : "text-gray-500"
            )}>
              Only lowercase letters, numbers, and hyphens allowed. Must be unique.
            </p>
          </div>

          <div className="space-y-2">
            <label className={cn(
              "text-sm font-medium",
              isDark ? "text-gray-300" : "text-gray-700"
            )}>
              Alternative Access
            </label>
            <div className={cn(
              "p-3 rounded-lg border text-sm font-mono break-all",
              isDark ? "bg-gray-800 border-gray-700 text-gray-400" : "bg-gray-50 border-gray-200 text-gray-600"
            )}>
              {FRONTEND_URL}/m/{page?.shortId}
            </div>
            <p className={cn(
              "text-xs",
              isDark ? "text-gray-500" : "text-gray-500"
            )}>
              This permanent short ID URL will always work, even if you change the slug.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className={cn(
              isDark 
                ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700" 
                : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100"
            )}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!slugStatus.available || slug === page?.slug || isChecking || isSaving}
            className="gap-2 bg-primary hover:bg-primary/90 text-white"
          >
            {isSaving ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// QR Code Modal Component - UPDATED
const QRCodeModal = ({ page, isOpen, onClose, isDark }) => {
  const [qrSize, setQrSize] = useState(256);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [showLogo, setShowLogo] = useState(true);
  const pageUrl = `${FRONTEND_URL}/m/${page?.slug || page?.shortId}`;

  useEffect(() => {
    if (isOpen && pageUrl) {
      generateQRCode();
    }
  }, [isOpen, pageUrl, qrSize, showLogo]);

  const generateQRCode = async () => {
    try {
      const options = {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: qrSize,
        color: {
          dark: '#000000',
          light: '#ffffff'
        }
      };
      
      const url = await QRCode.toDataURL(pageUrl, options);
      setQrDataUrl(url);
    } catch (err) {
      console.error('Error generating QR code:', err);
      toast.error('Failed to generate QR code');
    }
  };

  const downloadQRCode = () => {
    if (!qrDataUrl) return;
    
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `qr-${page?.slug || 'page'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('QR Code downloaded successfully!');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={cn(
        "sm:max-w-md",
        isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      )}>
        <DialogHeader>
          <DialogTitle className={isDark ? "text-white" : "text-gray-900"}>
            QR Code for {page?.title}
          </DialogTitle>
          <DialogDescription className={isDark ? "text-gray-400" : "text-gray-600"}>
            Scan to visit your page. Download and share this QR code.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center space-y-6 py-4">
          <div className={cn(
            "p-4 rounded-xl",
            isDark ? "bg-white" : "bg-white"
          )}>
            {qrDataUrl ? (
              <img 
                src={qrDataUrl} 
                alt={`QR Code for ${page?.title}`}
                width={qrSize}
                height={qrSize}
                className="rounded-lg"
              />
            ) : (
              <div className={cn(
                "flex items-center justify-center",
                isDark ? "bg-gray-800" : "bg-gray-100"
              )} style={{ width: qrSize, height: qrSize }}>
                <RefreshCw className="w-8 h-8 animate-spin text-gray-400" />
              </div>
            )}
          </div>

          <div className="w-full space-y-4">
            <div className="flex items-center justify-between">
              <span className={cn(
                "text-sm",
                isDark ? "text-gray-300" : "text-gray-700"
              )}>
                QR Code Size
              </span>
              <Select
                value={qrSize.toString()}
                onValueChange={(value) => setQrSize(parseInt(value))}
              >
                <SelectTrigger className={cn(
                  "w-24",
                  isDark 
                    ? "bg-gray-800 border-gray-700 text-white" 
                    : "bg-white border-gray-200 text-gray-900"
                )}>
                  <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent className={isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}>
                  <SelectItem value="128" className={isDark ? "text-white focus:bg-gray-700" : ""}>Small</SelectItem>
                  <SelectItem value="256" className={isDark ? "text-white focus:bg-gray-700" : ""}>Medium</SelectItem>
                  <SelectItem value="384" className={isDark ? "text-white focus:bg-gray-700" : ""}>Large</SelectItem>
                  <SelectItem value="512" className={isDark ? "text-white focus:bg-gray-700" : ""}>X-Large</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className={cn(
              "p-3 rounded-lg border text-sm font-mono break-all",
              isDark ? "bg-gray-800 border-gray-700 text-gray-300" : "bg-gray-50 border-gray-200 text-gray-600"
            )}>
              {pageUrl}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className={cn(
              isDark 
                ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700" 
                : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100"
            )}
          >
            Close
          </Button>
          <Button
            onClick={downloadQRCode}
            disabled={!qrDataUrl}
            className="gap-2 bg-primary hover:bg-primary/90 text-white"
          >
            <Download className="w-4 h-4" />
            Download QR Code
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const PagesDashboard = () => {
  const isDark = useTheme();
  const navigate = useNavigate();
  
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [copiedId, setCopiedId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);
  const [isSlugModalOpen, setIsSlugModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    totalViews: 0,
    avgViews: 0,
    engagement: 0
  });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 300);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    loadPages();
    loadStats();
  }, [filterStatus, debouncedSearch]);

  const loadPages = async () => {
    try {
      setLoading(true);
      const result = await pagesAPI.getPages({
        status: filterStatus === 'all' ? undefined : filterStatus,
        search: debouncedSearch || undefined
      });
      
      if (result.success) {
        setPages(result.pages || []);
      } else {
        toast.error(result.error || 'Failed to load pages');
      }
    } catch (error) {
      toast.error('Error loading pages');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const result = await pagesAPI.getDashboardStats();
      if (result.success && result.stats) {
        const total = result.stats.totalPages || 0;
        const published = result.stats.publishedPages || 0;
        const draft = result.stats.draftPages || 0;
        const totalViews = result.stats.totalViews || 0;
        
        setStats({
          total,
          published,
          draft,
          totalViews,
          avgViews: total > 0 ? Math.round(totalViews / total) : 0,
          engagement: total > 0 ? Math.round((published / total) * 100) : 0
        });
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const handleDelete = async (pageId) => {
    if (!window.confirm('Are you sure you want to delete this page?')) return;

    try {
      setIsTransitioning(true);
      const result = await pagesAPI.deletePage(pageId);
      if (result.success) {
        toast.success('Page deleted successfully');
        await loadPages();
        await loadStats();
      } else {
        toast.error(result.error || 'Failed to delete page');
      }
    } catch (error) {
      toast.error('Error deleting page');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleDuplicate = async (page) => {
    try {
      setIsTransitioning(true);
      const result = await pagesAPI.duplicatePage(page._id, {
        title: `${page.title} (Copy)`
      });
      
      if (result.success) {
        toast.success('Page duplicated successfully');
        await loadPages();
        await loadStats();
      } else {
        toast.error(result.error || 'Failed to duplicate page');
      }
    } catch (error) {
      toast.error('Error duplicating page');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handlePublishToggle = async (page) => {
    try {
      setIsTransitioning(true);
      const result = await pagesAPI.publishPage(page._id, !page.isPublished);
      if (result.success) {
        toast.success(`Page ${page.isPublished ? 'unpublished' : 'published'} successfully`);
        await loadPages();
        await loadStats();
      } else {
        toast.error(result.error || 'Failed to update page');
      }
    } catch (error) {
      toast.error('Error updating page');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleRefresh = async () => {
    setIsTransitioning(true);
    await Promise.all([loadPages(), loadStats()]);
    setIsTransitioning(false);
  };

  const handleSlugUpdated = (newSlug) => {
    // Update the page in the list
    setPages(pages.map(p => 
      p._id === selectedPage._id 
        ? { ...p, slug: newSlug }
        : p
    ));
    toast.success('Page URL updated successfully!');
  };

  const getFrontendUrl = (page) => {
    return `${FRONTEND_URL}/m/${page.slug || page.shortId}`;
  };

  const copyPageUrl = async (page) => {
    try {
      const url = getFrontendUrl(page);
      await navigator.clipboard.writeText(url);
      setCopiedId(page._id);
      toast.success('Page URL copied to clipboard!');
      
      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch (error) {
      toast.error('Failed to copy URL');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  const getTemplateIcon = (category) => {
    switch(category?.toLowerCase()) {
      case 'portfolio': return <Palette className="w-4 h-4" />;
      case 'business': return <Users className="w-4 h-4" />;
      case 'ecommerce': return <ShoppingCart className="w-4 h-4" />;
      case 'blog': return <FileText className="w-4 h-4" />;
      case 'landing': return <Sparkles className="w-4 h-4" />;
      case 'resume': return <Award className="w-4 h-4" />;
      case 'agency': return <TrendingUp className="w-4 h-4" />;
      default: return <LayoutTemplate className="w-4 h-4" />;
    }
  };

  const getTemplateGradient = (category) => {
    switch(category?.toLowerCase()) {
      case 'portfolio': return 'from-purple-500 to-pink-500';
      case 'business': return 'from-blue-500 to-cyan-500';
      case 'ecommerce': return 'from-green-500 to-emerald-500';
      case 'blog': return 'from-orange-500 to-red-500';
      case 'landing': return 'from-indigo-500 to-purple-500';
      case 'resume': return 'from-red-500 to-orange-500';
      case 'agency': return 'from-indigo-500 to-blue-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getTemplateColor = (category) => {
    switch(category?.toLowerCase()) {
      case 'portfolio': return isDark ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-50 text-purple-700';
      case 'business': return isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-50 text-blue-700';
      case 'ecommerce': return isDark ? 'bg-green-500/20 text-green-300' : 'bg-green-50 text-green-700';
      case 'blog': return isDark ? 'bg-orange-500/20 text-orange-300' : 'bg-orange-50 text-orange-700';
      case 'landing': return isDark ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-50 text-indigo-700';
      case 'resume': return isDark ? 'bg-red-500/20 text-red-300' : 'bg-red-50 text-red-700';
      default: return isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700';
    }
  };

  const statCards = [
    {
      title: 'Total Pages',
      value: stats.total,
      icon: FileText,
      color: 'blue',
      change: '+12%',
      description: 'All time pages'
    },
    {
      title: 'Published',
      value: stats.published,
      icon: Globe,
      color: 'green',
      change: '+8%',
      description: 'Live pages'
    },
    {
      title: 'Drafts',
      value: stats.draft,
      icon: Clock,
      color: 'yellow',
      change: '-3%',
      description: 'In progress'
    },
    {
      title: 'Total Views',
      value: stats.totalViews.toLocaleString(),
      icon: TrendingUp,
      color: 'purple',
      change: '+25%',
      description: 'All-time views'
    }
  ];

  const renderGridView = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <AnimatePresence>
        {pages.map((page, index) => {
          const gradient = getTemplateGradient(page.template?.category);
          const icon = getTemplateIcon(page.template?.category);
          const templateColor = getTemplateColor(page.template?.category);
          const frontendUrl = getFrontendUrl(page);
          const isCopied = copiedId === page._id;
          
          return (
            <motion.div
              key={page._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className={cn(
                "group rounded-xl overflow-hidden transition-all duration-300",
                isDark 
                  ? "bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-lg hover:shadow-primary/5" 
                  : "bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl"
              )}
            >
              <div className={`relative h-32 bg-gradient-to-r ${gradient} p-5`}>
                <div className="absolute top-3 right-3">
                  <Badge className={cn(
                    "px-2 py-1 text-xs font-medium",
                    page.isPublished 
                      ? isDark
                        ? "bg-green-500/20 text-green-300 border-green-500/30"
                        : "bg-green-100 text-green-800 border-green-200"
                      : isDark
                        ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                        : "bg-yellow-100 text-yellow-800 border-yellow-200"
                  )}>
                    {page.isPublished ? 'Published' : 'Draft'}
                  </Badge>
                </div>
                <div className="absolute -bottom-6 left-5">
                  <div className={cn(
                    "w-12 h-12 rounded-lg shadow-md flex items-center justify-center",
                    isDark ? "bg-gray-800" : "bg-white"
                  )}>
                    <div className={cn(
                      "w-8 h-8 rounded-md flex items-center justify-center",
                      templateColor
                    )}>
                      {icon}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <Link 
                      to={`/dashboard/pages/edit/${page._id}`}
                      className={cn(
                        "font-semibold hover:text-primary transition-colors",
                        isDark ? "text-white" : "text-gray-900"
                      )}
                    >
                      {page.title}
                    </Link>
                    <p className={cn(
                      "text-xs mt-1 flex items-center gap-1",
                      isDark ? "text-gray-500" : "text-gray-500"
                    )}>
                      <Globe className="w-3 h-3" />
                      /m/{page.slug}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 mt-4 text-sm">
                  <div className={cn(
                    "flex items-center gap-1",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}>
                    <Eye className="w-4 h-4" />
                    <span>{page.views || 0} views</span>
                  </div>
                  <div className={cn(
                    "flex items-center gap-1",
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}>
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(page.updatedAt)}</span>
                  </div>
                </div>
                
                {page.template && (
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-3">
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full flex items-center gap-1",
                        templateColor
                      )}>
                        {icon}
                        {page.template.name || page.template.category}
                      </span>
                      
                      <div className="flex items-center gap-1">
                        {page.isPublished && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyPageUrl(page)}
                            className={cn(
                              "h-7 px-2 text-xs font-medium rounded-lg transition-all",
                              isCopied
                                ? isDark
                                  ? "bg-green-500/20 text-green-300 hover:bg-green-500/30"
                                  : "bg-green-100 text-green-700 hover:bg-green-200"
                                : isDark
                                  ? "text-blue-400 hover:bg-blue-500/10"
                                  : "text-blue-700 hover:bg-blue-50"
                            )}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 mr-1" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Link2 className="w-3 h-3 mr-1" />
                                Copy URL
                              </>
                            )}
                          </Button>
                        )}
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedPage(page);
                            setIsQRModalOpen(true);
                          }}
                          className={cn(
                            "h-7 w-7 p-0 rounded-lg transition-all",
                            isDark 
                              ? "text-gray-400 hover:text-purple-400 hover:bg-purple-500/10" 
                              : "text-gray-500 hover:text-purple-600 hover:bg-purple-50"
                          )}
                          title="Generate QR Code"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      {page.isPublished && (
                        <p className={cn(
                          "text-xs truncate max-w-[150px]",
                          isDark ? "text-gray-500" : "text-gray-500"
                        )} title={frontendUrl}>
                          {frontendUrl.replace(FRONTEND_URL, '')}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-1 ml-auto">
                        <Button
                          size="icon"
                          variant="ghost"
                          asChild
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-primary hover:bg-primary/10" 
                              : "text-gray-500 hover:text-primary hover:bg-primary/10"
                          )}
                        >
                          <Link to={`/dashboard/pages/edit/${page._id}`} title="Edit">
                            <Edit className="w-4 h-4" />
                          </Link>
                        </Button>
                        
                        {page.isPublished && (
                          <Button
                            size="icon"
                            variant="ghost"
                            asChild
                            className={cn(
                              "h-8 w-8 rounded-lg transition-all duration-200",
                              isDark 
                                ? "text-gray-400 hover:text-blue-400 hover:bg-blue-500/10" 
                                : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                            )}
                          >
                            <a href={frontendUrl} target="_blank" rel="noopener noreferrer" title="View live page">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handlePublishToggle(page)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            page.isPublished
                              ? isDark
                                ? "text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10"
                                : "text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50"
                              : isDark
                                ? "text-green-400 hover:text-green-300 hover:bg-green-500/10"
                                : "text-green-600 hover:text-green-700 hover:bg-green-50"
                          )}
                          title={page.isPublished ? 'Unpublish' : 'Publish'}
                        >
                          {page.isPublished ? <EyeOff className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                        </Button>
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDuplicate(page)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-purple-400 hover:bg-purple-500/10" 
                              : "text-gray-500 hover:text-purple-600 hover:bg-purple-50"
                          )}
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(page._id)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-red-400 hover:bg-red-500/10" 
                              : "text-gray-500 hover:text-red-600 hover:bg-red-50"
                          )}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );

  const renderListView = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn(
        "rounded-xl border overflow-hidden",
        isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={cn(
            "border-b",
            isDark ? "bg-gray-800/50 border-gray-700" : "bg-gray-50 border-gray-200"
          )}>
            <tr>
              {['Page', 'Template', 'Status', 'Live URL', 'Views', 'Last Updated', 'Actions'].map((header) => (
                <th key={header} className={cn(
                  "px-6 py-4 text-left text-xs font-medium uppercase tracking-wider",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={cn(
            "divide-y",
            isDark ? "divide-gray-800" : "divide-gray-200"
          )}>
            <AnimatePresence>
              {pages.map((page, index) => {
                const frontendUrl = getFrontendUrl(page);
                const templateColor = getTemplateColor(page.template?.category);
                const isCopied = copiedId === page._id;
                
                return (
                  <motion.tr
                    key={page._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "transition-colors",
                      isDark ? "hover:bg-gray-800/50" : "hover:bg-gray-50"
                    )}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center",
                          templateColor
                        )}>
                          {getTemplateIcon(page.template?.category)}
                        </div>
                        <div>
                          <Link
                            to={`/dashboard/pages/edit/${page._id}`}
                            className={cn(
                              "font-medium hover:text-primary transition-colors",
                              isDark ? "text-white" : "text-gray-900"
                            )}
                          >
                            {page.title}
                          </Link>
                          <p className={cn(
                            "text-xs",
                            isDark ? "text-gray-500" : "text-gray-500"
                          )}>
                            /m/{page.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-sm",
                        isDark ? "text-gray-300" : "text-gray-600"
                      )}>
                        {page.template?.name || page.template?.category || 'Custom'}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4">
                      <Badge className={cn(
                        "text-xs font-medium",
                        page.isPublished 
                          ? isDark
                            ? "bg-green-500/20 text-green-300 border-green-500/30"
                            : "bg-green-100 text-green-800 border-green-200"
                          : isDark
                            ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                            : "bg-yellow-100 text-yellow-800 border-yellow-200"
                      )}>
                        {page.isPublished ? 'Published' : 'Draft'}
                      </Badge>
                    </td>
                    
                    <td className="px-6 py-4">
                      {page.isPublished ? (
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-sm truncate max-w-[150px]",
                            isDark ? "text-gray-400" : "text-gray-600"
                          )} title={frontendUrl}>
                            {frontendUrl.replace(FRONTEND_URL, '')}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => copyPageUrl(page)}
                            className={cn(
                              "h-7 w-7 rounded-lg transition-colors",
                              isCopied
                                ? isDark
                                  ? "text-green-400 bg-green-500/10 hover:bg-green-500/20"
                                  : "text-green-600 bg-green-50 hover:bg-green-100"
                                : isDark
                                  ? "text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"
                                  : "text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                            )}
                            title="Copy URL"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Link2 className="w-3.5 h-3.5" />
                            )}
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => {
                              setSelectedPage(page);
                              setIsQRModalOpen(true);
                            }}
                            className={cn(
                              "h-7 w-7 rounded-lg transition-colors",
                              isDark 
                                ? "text-gray-500 hover:text-purple-400 hover:bg-purple-500/10" 
                                : "text-gray-400 hover:text-purple-600 hover:bg-purple-50"
                            )}
                            title="Generate QR Code"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      ) : (
                        <span className={cn(
                          "text-sm",
                          isDark ? "text-gray-600" : "text-gray-400"
                        )}>
                          Not published
                        </span>
                      )}
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className={cn(
                        "flex items-center gap-1 text-sm",
                        isDark ? "text-gray-300" : "text-gray-600"
                      )}>
                        <Eye className={cn(
                          "w-4 h-4",
                          isDark ? "text-gray-500" : "text-gray-400"
                        )} />
                        {page.views || 0}
                      </div>
                    </td>
                    
                    <td className={cn(
                      "px-6 py-4 text-sm",
                      isDark ? "text-gray-300" : "text-gray-600"
                    )}>
                      {formatDate(page.updatedAt)}
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setSelectedPage(page);
                            setIsSlugModalOpen(true);
                          }}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-primary hover:bg-primary/10" 
                              : "text-gray-500 hover:text-primary hover:bg-primary/10"
                          )}
                          title="Edit URL Slug"
                        >
                          <Settings className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          asChild
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-primary hover:bg-primary/10" 
                              : "text-gray-500 hover:text-primary hover:bg-primary/10"
                          )}
                        >
                          <Link to={`/dashboard/pages/edit/${page._id}`} title="Edit">
                            <Edit className="w-4 h-4" />
                          </Link>
                        </Button>
                        
                        {page.isPublished && (
                          <Button
                            size="icon"
                            variant="ghost"
                            asChild
                            className={cn(
                              "h-8 w-8 rounded-lg transition-all duration-200",
                              isDark 
                                ? "text-gray-400 hover:text-blue-400 hover:bg-blue-500/10" 
                                : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                            )}
                          >
                            <a href={frontendUrl} target="_blank" rel="noopener noreferrer" title="View live page">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handlePublishToggle(page)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            page.isPublished
                              ? isDark
                                ? "text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/10"
                                : "text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50"
                              : isDark
                                ? "text-green-400 hover:text-green-300 hover:bg-green-500/10"
                                : "text-green-600 hover:text-green-700 hover:bg-green-50"
                          )}
                          title={page.isPublished ? 'Unpublish' : 'Publish'}
                        >
                          {page.isPublished ? <EyeOff className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                        </Button>
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDuplicate(page)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-purple-400 hover:bg-purple-500/10" 
                              : "text-gray-500 hover:text-purple-600 hover:bg-purple-50"
                          )}
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(page._id)}
                          className={cn(
                            "h-8 w-8 rounded-lg transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-red-400 hover:bg-red-500/10" 
                              : "text-gray-500 hover:text-red-600 hover:bg-red-50"
                          )}
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  // Loading state
  if (loading && pages.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Skeleton className={cn("h-10 w-48", isDark ? "bg-gray-800" : "bg-gray-200")} />
          <div className="flex gap-3">
            <Skeleton className={cn("h-10 w-24", isDark ? "bg-gray-800" : "bg-gray-200")} />
            <Skeleton className={cn("h-10 w-32", isDark ? "bg-gray-800" : "bg-gray-200")} />
          </div>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className={cn("h-32 rounded-xl", isDark ? "bg-gray-800" : "bg-gray-200")} />
          ))}
        </div>
        
        <Skeleton className={cn("h-20 rounded-xl", isDark ? "bg-gray-800" : "bg-gray-200")} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className={cn("h-64 rounded-xl", isDark ? "bg-gray-800" : "bg-gray-200")} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Modals */}
      {selectedPage && (
        <>
          <SlugEditorModal
            page={selectedPage}
            isOpen={isSlugModalOpen}
            onClose={() => {
              setIsSlugModalOpen(false);
              setSelectedPage(null);
            }}
            onSlugUpdated={handleSlugUpdated}
            isDark={isDark}
          />
          
          <QRCodeModal
            page={selectedPage}
            isOpen={isQRModalOpen}
            onClose={() => {
              setIsQRModalOpen(false);
              setSelectedPage(null);
            }}
            isDark={isDark}
          />
        </>
      )}

      {/* Loading Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/5 dark:bg-white/5 pointer-events-none z-50 flex items-center justify-center"
          >
            <div className={cn(
              "rounded-full p-3 shadow-lg",
              isDark ? "bg-gray-800" : "bg-white"
            )}>
              <RefreshCw className="w-6 h-6 animate-spin text-primary" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className={cn(
              "text-3xl font-bold",
              isDark ? "text-white" : "text-gray-900"
            )}>My Pages</h1>
            <Badge className={cn(
              "px-2.5 py-0.5 text-xs font-medium",
              isDark ? "bg-primary/20 text-primary-300 border-primary/30" : "bg-primary/10 text-primary border-primary/20"
            )}>
              {stats.total} total
            </Badge>
          </div>
          <p className={isDark ? "text-gray-400" : "text-gray-600"}>
            Create, manage, and publish your pages
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={handleRefresh}
            className={cn(
              "gap-2 transition-all duration-200",
              isDark 
                ? "bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700" 
                : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
            )}
          >
            <RefreshCw className={cn("w-4 h-4", isTransitioning && "animate-spin")} />
            Refresh
          </Button>
          
          <Button
            onClick={() => navigate('/dashboard/pages/new')}
            className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-sm transition-all duration-200"
          >
            <Plus className="w-4 h-4" />
            Create Page
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 grid-cols-2 lg:grid-cols-4"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          const color = stat.color;
          
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -2 }}
              className={cn(
                "rounded-xl p-6 transition-all duration-200",
                isDark 
                  ? "bg-gray-900 border border-gray-800 hover:border-gray-700" 
                  : "bg-white border border-gray-200 hover:border-gray-300 shadow-sm"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={isDark ? "text-gray-400" : "text-gray-600"}>{stat.title}</span>
                <Icon className={cn(
                  "w-5 h-5",
                  isDark ? `text-${color}-400` : `text-${color}-600`
                )} />
              </div>
              <div className={cn(
                "text-3xl font-bold",
                isDark ? "text-white" : "text-gray-900"
              )}>
                {stat.value}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={cn(
                  "text-xs px-2 py-0.5",
                  isDark ? "bg-green-500/20 text-green-300 border-green-500/30" : "bg-green-100 text-green-800 border-green-200"
                )}>
                  {stat.change}
                </Badge>
                <span className={cn(
                  "text-xs",
                  isDark ? "text-gray-500" : "text-gray-500"
                )}>
                  {stat.description}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={cn(
          "rounded-xl p-4",
          isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-200"
        )}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className={cn(
                "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4",
                isDark ? "text-gray-500" : "text-gray-400"
              )} />
              <Input
                type="text"
                placeholder="Search pages by title or slug..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  "pl-10 pr-10",
                  isDark 
                    ? "bg-gray-800 border-gray-700 text-white placeholder:text-gray-500" 
                    : "bg-white border-gray-200 text-gray-900 placeholder:text-gray-500"
                )}
              />
              {searchQuery && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setSearchQuery('')}
                  className={cn(
                    "absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8",
                    isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"
                  )}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Select
              value={filterStatus}
              onValueChange={(value) => {
                setFilterStatus(value);
                setIsTransitioning(true);
                setTimeout(() => setIsTransitioning(false), 300);
              }}
            >
              <SelectTrigger className={cn(
                "w-[140px]",
                isDark 
                  ? "bg-gray-800 border-gray-700 text-white" 
                  : "bg-white border-gray-200 text-gray-900"
              )}>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent className={isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}>
                <SelectItem value="all" className={isDark ? "text-white focus:bg-gray-700" : ""}>All Status</SelectItem>
                <SelectItem value="published" className={isDark ? "text-white focus:bg-gray-700" : ""}>Published</SelectItem>
                <SelectItem value="draft" className={isDark ? "text-white focus:bg-gray-700" : ""}>Drafts</SelectItem>
              </SelectContent>
            </Select>

            <div className={cn(
              "flex border rounded-lg overflow-hidden",
              isDark ? "border-gray-700" : "border-gray-200"
            )}>
              <Button
                size="icon"
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                onClick={() => {
                  setViewMode('grid');
                  setIsTransitioning(true);
                  setTimeout(() => setIsTransitioning(false), 300);
                }}
                className={cn(
                  "rounded-none h-9 w-9",
                  viewMode === 'grid'
                    ? "bg-primary text-white hover:bg-primary/90"
                    : isDark
                      ? "text-gray-400 hover:text-white hover:bg-gray-800"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                onClick={() => {
                  setViewMode('list');
                  setIsTransitioning(true);
                  setTimeout(() => setIsTransitioning(false), 300);
                }}
                className={cn(
                  "rounded-none h-9 w-9",
                  viewMode === 'list'
                    ? "bg-primary text-white hover:bg-primary/90"
                    : isDark
                      ? "text-gray-400 hover:text-white hover:bg-gray-800"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                )}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Pages Grid/List */}
      <AnimatePresence mode="wait">
        {pages.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "rounded-xl p-12 text-center",
              isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-200"
            )}
          >
            <div className={cn(
              "w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4",
              isDark ? "bg-gray-800" : "bg-gray-100"
            )}>
              <LayoutTemplate className={cn(
                "w-10 h-10",
                isDark ? "text-gray-600" : "text-gray-400"
              )} />
            </div>
            <h3 className={cn(
              "text-xl font-semibold mb-2",
              isDark ? "text-white" : "text-gray-900"
            )}>
              {debouncedSearch ? 'No pages found' : 'No pages yet'}
            </h3>
            <p className={cn(
              "mb-6 max-w-md mx-auto",
              isDark ? "text-gray-400" : "text-gray-600"
            )}>
              {debouncedSearch 
                ? 'Try adjusting your search or filter'
                : 'Get started by creating your first page. Choose from our collection of professional templates.'
              }
            </p>
            {debouncedSearch ? (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setFilterStatus('all');
                }}
                className={cn(
                  "px-6 py-3",
                  isDark 
                    ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700" 
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100"
                )}
              >
                Clear filters
              </Button>
            ) : (
              <Button
                onClick={() => navigate('/dashboard/pages/new')}
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-white gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Your First Page
              </Button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key={viewMode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {viewMode === 'grid' ? renderGridView() : renderListView()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PagesDashboard;