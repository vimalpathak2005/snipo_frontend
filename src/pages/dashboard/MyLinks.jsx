// src/pages/dashboard/links/MyLinks.jsx - WITH SMOOTH TRANSITIONS AND ACTIVE TOGGLE
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import EditUrlModal from '@/components/EditUrlModal';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { toast } from 'sonner';
import { 
  Link2, 
  Search, 
  Filter, 
  MoreVertical, 
  Copy, 
  BarChart3, 
  QrCode, 
  Eye,
  Clock,
  Shield,
  Trash2,
  Edit,
  Plus,
  TrendingUp,
  Calendar,
  ExternalLink,
  RefreshCw,
  SortAsc,
  SortDesc,
  Grid,
  List,
  X,
  CheckCircle,
  XCircle,
  PlayCircle,
  PauseCircle,
  Lock,
  Hash,
  ArrowUpRight,
  Globe,
  MousePointerClick,
  CalendarDays,
  Activity,
  Power,
  PowerOff
} from 'lucide-react';
import { urlAPI, analyticsAPI } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// Simple theme detection that works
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

    // Check immediately
    checkTheme();

    // Create observer for class changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          checkTheme();
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    // Also listen for theme toggle events
    const handleThemeChange = () => checkTheme();
    window.addEventListener('themechange', handleThemeChange);

    return () => {
      observer.disconnect();
      window.removeEventListener('themechange', handleThemeChange);
    };
  }, []);

  return isDark;
};

export default function MyLinks() {
  const isDark = useTheme();
  
  const [loading, setLoading] = useState(true);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [urls, setUrls] = useState([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUrls, setTotalUrls] = useState(0);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('list');
  const [togglingId, setTogglingId] = useState(null);
  const [editingUrl, setEditingUrl] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [todayClicksMap, setTodayClicksMap] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const limit = 12;


  const BACKEND_URL =  import.meta.env.VITE_API_URL || 'http://95.216.48.247:5000';

  // Debounce search with smooth transition
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
      // Start transition when search changes
      setIsTransitioning(true);
      setTimeout(() => setIsTransitioning(false), 300);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  // Smooth transition when filter or sort changes
  const handleFilterChange = (value) => {
    console.log('🔽 Filter changed to:', value);
    setIsTransitioning(true);
    setFilter(value);
    setPage(1);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handleSortChange = (value) => {
    console.log('🔽 Sort changed to:', value);
    setIsTransitioning(true);
    setSortBy(value);
    setPage(1);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handleViewModeChange = (mode) => {
    setIsTransitioning(true);
    setViewMode(mode);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  // Load URLs when dependencies change
  useEffect(() => {
    loadUrls();
  }, [page, debouncedSearch, filter, sortBy]);

  // Load today's clicks when URLs change
  useEffect(() => {
    if (urls.length > 0) {
      loadTodayClicks();
    }
  }, [urls]);

  const loadUrls = useCallback(async () => {
    try {
      setLoading(true);
      
      // Map filter to API expected values
      let statusFilter = undefined;
      if (filter !== 'all') {
        switch(filter) {
          case 'active':
            statusFilter = 'active';
            break;
          case 'inactive':
            statusFilter = 'inactive';
            break;
          case 'expired':
            statusFilter = 'expired';
            break;
          case 'protected':
            statusFilter = 'protected';
            break;
          default:
            statusFilter = filter;
        }
      }
      
      // Map sort to API expected values
      let sortField = 'createdAt';
      let sortOrder = 'desc';
      
      switch(sortBy) {
        case 'newest':
          sortField = 'createdAt';
          sortOrder = 'desc';
          break;
        case 'oldest':
          sortField = 'createdAt';
          sortOrder = 'asc';
          break;
        case 'clicks':
          sortField = 'clicks';
          sortOrder = 'desc';
          break;
        case 'title':
          sortField = 'title';
          sortOrder = 'asc';
          break;
      }
      
      console.log('📡 Loading URLs with params:', {
        page,
        limit,
        search: debouncedSearch || undefined,
        status: statusFilter,
        sortBy: sortField,
        sortOrder
      });
      
      // Make API call with all parameters
      const response = await urlAPI.getUserUrls({
        page,
        limit,
        search: debouncedSearch || undefined,
        status: statusFilter,
        sortBy: sortField,
        sortOrder
      });
      
      console.log('📥 API Response:', response);
      
      // Parse response based on structure
      let urlsData = [];
      let total = 0;
      let pages = 1;
      
      if (response?.data) {
        if (Array.isArray(response.data)) {
          urlsData = response.data;
          total = response.data.length;
          pages = 1;
        } else if (response.data.urls && Array.isArray(response.data.urls)) {
          urlsData = response.data.urls;
          total = response.data.pagination?.total || response.data.total || urlsData.length;
          pages = response.data.pagination?.pages || response.data.pages || Math.ceil(total / limit) || 1;
        } else if (response.data.links && Array.isArray(response.data.links)) {
          urlsData = response.data.links;
          total = response.data.total || response.data.pagination?.total || urlsData.length;
          pages = response.data.pages || response.data.pagination?.pages || Math.ceil(total / limit) || 1;
        }
      } else if (response?.urls && Array.isArray(response.urls)) {
        urlsData = response.urls;
        total = response.total || urlsData.length;
        pages = response.pages || Math.ceil(total / limit) || 1;
      } else if (response?.links && Array.isArray(response.links)) {
        urlsData = response.links;
        total = response.total || urlsData.length;
        pages = response.pages || Math.ceil(total / limit) || 1;
      } else if (Array.isArray(response)) {
        urlsData = response;
        total = response.length;
        pages = 1;
      }
      
      console.log('✅ Processed data:', { urlsData: urlsData.length, total, pages });
      
      // Smoothly update URLs with a small delay for transition
      setTimeout(() => {
        setUrls(urlsData);
        setTotalPages(pages);
        setTotalUrls(total);
        setLoading(false);
      }, 100);
      
    } catch (error) {
      console.error('❌ Error loading URLs:', error);
      toast.error('Failed to load URLs');
      setUrls([]);
      setTotalPages(1);
      setTotalUrls(0);
      setLoading(false);
    }
  }, [page, debouncedSearch, filter, sortBy, limit]);

  const loadTodayClicks = useCallback(async () => {
    if (urls.length === 0) return;
    
    setAnalyticsLoading(true);
    try {
      const clicksMap = {};
      console.log('📊 Loading today\'s clicks for', urls.length, 'URLs');
      
      // Process in batches to avoid too many concurrent requests
      const batchSize = 5;
      for (let i = 0; i < urls.length; i += batchSize) {
        const batch = urls.slice(i, i + batchSize);
        
        const batchPromises = batch.map(async (url) => {
          try {
            // Try to get analytics for the last 24 hours
            const response = await analyticsAPI.getUrlAnalytics(url.shortCode, '24h');
            
            // Extract today's clicks from response
            let todayClicks = 0;
            
            // Check various response structures
            if (response?.data) {
              if (response.data.todayClicks !== undefined) {
                todayClicks = response.data.todayClicks;
              } else if (response.data.clicks24h !== undefined) {
                todayClicks = response.data.clicks24h;
              } else if (response.data.summary?.clicks24h !== undefined) {
                todayClicks = response.data.summary.clicks24h;
              }
            } else {
              if (response?.todayClicks !== undefined) {
                todayClicks = response.todayClicks;
              } else if (response?.clicks24h !== undefined) {
                todayClicks = response.clicks24h;
              } else if (response?.summary?.clicks24h !== undefined) {
                todayClicks = response.summary.clicks24h;
              }
            }
            
            return { shortCode: url.shortCode, clicks: todayClicks };
            
          } catch (error) {
            console.warn(`⚠️ Could not fetch analytics for ${url.shortCode}:`, error);
            return { shortCode: url.shortCode, clicks: 0 };
          }
        });
        
        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(result => {
          if (result) {
            clicksMap[result.shortCode] = result.clicks;
          }
        });
      }
      
      console.log('✅ Today clicks map:', clicksMap);
      setTodayClicksMap(clicksMap);
      setAnalyticsLoading(false);
      
    } catch (error) {
      console.error('❌ Error loading today clicks:', error);
      setAnalyticsLoading(false);
    }
  }, [urls]);

  const toggleActiveStatus = async (url) => {
    try {
      const shortCode = url.shortCode;
      const currentStatus = url.isActive !== false;
      const newStatus = !currentStatus;
      
      setTogglingId(shortCode);
      
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await fetch(`${BACKEND_URL}/api/url/${shortCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ isActive: newStatus })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.message || result.error || `HTTP ${response.status}`);
      }
      
      toast.success(`Link ${newStatus ? 'activated' : 'deactivated'} successfully`);
      
      // Smoothly update the URL status
      setUrls(prevUrls => 
        prevUrls.map(u => 
          u.shortCode === shortCode 
            ? { ...u, isActive: newStatus } 
            : u
        )
      );
      
    } catch (error) {
      toast.error(error.message || 'Failed to update link status');
    } finally {
      setTogglingId(null);
    }
  };

  const handleEditClick = (url) => {
    setEditingUrl(url);
    setEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    loadUrls();
    toast.success('URL updated successfully');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const deleteUrl = async (shortCode) => {
    if (!window.confirm('Are you sure you want to delete this link?')) {
      return;
    }

    try {
      await urlAPI.deleteUrl(shortCode);
      toast.success('Link deleted successfully');
      loadUrls();
    } catch (error) {
      toast.error('Failed to delete URL');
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

  const getStatusBadge = (url) => {
    const now = new Date();
    const isExpired = url.expiresAt && new Date(url.expiresAt) < now;
    const isInactive = url.isActive === false || !url.isActive;
    const isProtected = url.password && url.password.length > 0;

    if (isExpired) {
      return { 
        label: 'Expired', 
        lightClass: 'bg-red-50 text-red-700 border-red-200',
        darkClass: 'dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20',
        icon: XCircle
      };
    }
    if (isInactive) {
      return { 
        label: 'Inactive', 
        lightClass: 'bg-gray-100 text-gray-700 border-gray-200',
        darkClass: 'dark:bg-gray-500/10 dark:text-gray-400 dark:border-gray-500/20',
        icon: PauseCircle
      };
    }
    if (isProtected) {
      return { 
        label: 'Protected', 
        lightClass: 'bg-purple-50 text-purple-700 border-purple-200',
        darkClass: 'dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20',
        icon: Lock
      };
    }
    return { 
      label: 'Active', 
      lightClass: 'bg-green-50 text-green-700 border-green-200',
      darkClass: 'dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20',
      icon: CheckCircle
    };
  };

  // Memoized stats
  const stats = useMemo(() => {
    const totalClicks = urls.reduce((sum, url) => sum + (url.clicks || 0), 0);
    const activeLinks = urls.filter(url => 
      url.isActive !== false && 
      (!url.expiresAt || new Date(url.expiresAt) > new Date())
    ).length;
    const totalTodayClicks = Object.values(todayClicksMap).reduce((sum, clicks) => sum + clicks, 0);
    
    return { totalClicks, activeLinks, totalTodayClicks };
  }, [urls, todayClicksMap]);

  const filterOptions = [
    { value: 'all', label: 'All Links' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'expired', label: 'Expired' },
    { value: 'protected', label: 'Protected' },
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'clicks', label: 'Most Clicks' },
    { value: 'title', label: 'Title A-Z' },
  ];

  // Grid View Component with Toggle Button
  const GridView = ({ urls }) => {
    return (
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {urls.map((url, index) => {
          const status = getStatusBadge(url);
          const StatusIcon = status.icon;
          const shortUrl = `${BACKEND_URL}/${url.shortCode}`;
          const todayClicks = todayClicksMap[url.shortCode] || 0;
          const isActive = url.isActive !== false;
          
          return (
            <motion.div
              key={url._id || url.shortCode}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className={cn(
                "rounded-lg border p-4 transition-all duration-300",
                isDark 
                  ? "bg-gray-900 border-gray-800 hover:border-gray-700 hover:shadow-lg hover:shadow-primary/5" 
                  : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-md"
              )}
            >
              <div className="space-y-3">
                {/* Header with Status and Toggle */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn(
                        "text-sm font-mono truncate",
                        isDark ? "text-gray-400" : "text-gray-600"
                      )}>
                        {BACKEND_URL.replace('http://', '').replace('https://', '')}/
                        <span className={cn(
                          "font-semibold",
                          isDark ? "text-white" : "text-gray-900"
                        )}>{url.shortCode}</span>
                      </span>
                    </div>
                    <Badge className={cn(
                      "text-xs font-normal border gap-1 inline-flex",
                      status.lightClass,
                      status.darkClass
                    )}>
                      <StatusIcon className="w-3 h-3" />
                      {status.label}
                    </Badge>
                  </div>
                  
                  {/* Toggle Active/Inactive Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-8 w-8 transition-all duration-300",
                      isActive
                        ? isDark
                          ? "text-green-400 hover:text-green-300 hover:bg-green-500/10"
                          : "text-green-600 hover:text-green-700 hover:bg-green-50"
                        : isDark
                          ? "text-gray-500 hover:text-gray-400 hover:bg-gray-800"
                          : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    )}
                    onClick={() => toggleActiveStatus(url)}
                    disabled={togglingId === url.shortCode}
                    title={isActive ? "Deactivate link" : "Activate link"}
                  >
                    {togglingId === url.shortCode ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : isActive ? (
                      <Power className="w-4 h-4" />
                    ) : (
                      <PowerOff className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                <p className={cn(
                  "text-xs truncate",
                  isDark ? "text-gray-500" : "text-gray-500"
                )} title={url.originalUrl}>
                  {url.originalUrl}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2">
                  <div className={cn(
                    "rounded-lg p-2 transition-colors duration-200",
                    isDark ? "bg-gray-800/50" : "bg-gray-50"
                  )}>
                    <div className="flex items-center gap-1 text-xs">
                      <Calendar className={cn(
                        "w-3 h-3",
                        isDark ? "text-gray-500" : "text-gray-500"
                      )} />
                      <span className={cn(
                        "truncate",
                        isDark ? "text-gray-400" : "text-gray-600"
                      )}>{formatDate(url.createdAt)}</span>
                    </div>
                  </div>
                  <div className={cn(
                    "rounded-lg p-2 transition-colors duration-200",
                    isDark ? "bg-gray-800/50" : "bg-gray-50"
                  )}>
                    <div className="flex items-center gap-1 text-xs">
                      <MousePointerClick className={cn(
                        "w-3 h-3",
                        isDark ? "text-gray-500" : "text-gray-500"
                      )} />
                      <span className={cn(
                        isDark ? "text-gray-400" : "text-gray-600"
                      )}>{url.clicks || 0} clicks</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      "flex-1 h-8 text-xs transition-all duration-200",
                      isDark 
                        ? "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-600" 
                        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    )}
                    asChild
                  >
                    <Link to={`/dashboard/analytics/${url.shortCode}`}>
                      <BarChart3 className="w-3 h-3 mr-1" />
                      Stats
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      "flex-1 h-8 text-xs transition-all duration-200",
                      isDark 
                        ? "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-600" 
                        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    )}
                    asChild
                  >
                    <Link to={`/dashboard/qr-codes/${url.shortCode}`}>
                      <QrCode className="w-3 h-3 mr-1" />
                      QR
                    </Link>
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className={cn(
                        "h-8 w-8 transition-all duration-200",
                        isDark 
                          ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                          : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                      )}>
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className={cn(
                      "w-40",
                      isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
                    )}>
                      <DropdownMenuItem 
                        onClick={() => copyToClipboard(shortUrl)}
                        className={cn(
                          "cursor-pointer transition-colors duration-200",
                          isDark 
                            ? "text-gray-300 focus:bg-gray-800 focus:text-white" 
                            : "text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                        )}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleEditClick(url)}
                        className={cn(
                          "cursor-pointer transition-colors duration-200",
                          isDark 
                            ? "text-gray-300 focus:bg-gray-800 focus:text-white" 
                            : "text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                        )}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className={cn(
                        "cursor-pointer transition-colors duration-200",
                        isDark 
                          ? "text-gray-300 focus:bg-gray-800 focus:text-white" 
                          : "text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                      )}>
                        <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit
                        </a>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className={isDark ? "bg-gray-800" : "bg-gray-100"} />
                      <DropdownMenuItem 
                        onClick={() => deleteUrl(url.shortCode)} 
                        className="text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-500/10 focus:text-red-700 dark:focus:text-red-400 cursor-pointer transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    );
  };

  // List View Component with Toggle Button
  const ListView = ({ urls }) => {
    return (
      <motion.div 
        className="space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {urls.map((url, index) => {
          const status = getStatusBadge(url);
          const StatusIcon = status.icon;
          const shortUrl = `${BACKEND_URL}/${url.shortCode}`;
          const todayClicks = todayClicksMap[url.shortCode] || 0;
          const isActive = url.isActive !== false;
          
          return (
            <motion.div
              key={url._id || url.shortCode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className={cn(
                "rounded-lg border p-4 transition-all duration-300",
                isDark 
                  ? "bg-gray-900 border-gray-800 hover:border-gray-700 hover:shadow-lg hover:shadow-primary/5" 
                  : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-md"
              )}
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                {/* Main Content */}
                <div className="flex-1 space-y-3">
                  {/* URL and Status with Toggle */}
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "text-sm font-mono",
                          isDark ? "text-gray-400" : "text-gray-600"
                        )}>
                          {BACKEND_URL.replace('http://', '').replace('https://', '')}/
                          <span className={cn(
                            "font-semibold",
                            isDark ? "text-white" : "text-gray-900"
                          )}>{url.shortCode}</span>
                        </span>
                        <Badge className={cn(
                          "text-xs font-normal border gap-1",
                          status.lightClass,
                          status.darkClass
                        )}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </Badge>
                      </div>
                      <p className={cn(
                        "text-sm break-all",
                        isDark ? "text-gray-500" : "text-gray-500"
                      )} title={url.originalUrl}>
                        {url.originalUrl}
                      </p>
                    </div>
                    
                    {/* Desktop Actions with Toggle */}
                    <div className="hidden lg:flex items-center gap-1">
                      {/* Toggle Active/Inactive Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-8 w-8 transition-all duration-300",
                          isActive
                            ? isDark
                              ? "text-green-400 hover:text-green-300 hover:bg-green-500/10"
                              : "text-green-600 hover:text-green-700 hover:bg-green-50"
                            : isDark
                              ? "text-gray-500 hover:text-gray-400 hover:bg-gray-800"
                              : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                        )}
                        onClick={() => toggleActiveStatus(url)}
                        disabled={togglingId === url.shortCode}
                        title={isActive ? "Deactivate link" : "Activate link"}
                      >
                        {togglingId === url.shortCode ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : isActive ? (
                          <Power className="w-4 h-4" />
                        ) : (
                          <PowerOff className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-8 w-8 transition-all duration-200",
                          isDark 
                            ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                        )}
                        onClick={() => copyToClipboard(shortUrl)}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "h-8 w-8 transition-all duration-200",
                          isDark 
                            ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                        )}
                        onClick={() => handleEditClick(url)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className={cn(
                            "h-8 w-8 transition-all duration-200",
                            isDark 
                              ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                              : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                          )}>
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className={cn(
                          "w-40",
                          isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
                        )}>
                          <DropdownMenuItem asChild className={cn(
                            "cursor-pointer transition-colors duration-200",
                            isDark 
                              ? "text-gray-300 focus:bg-gray-800 focus:text-white" 
                              : "text-gray-700 focus:bg-gray-100 focus:text-gray-900"
                          )}>
                            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Visit
                            </a>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className={isDark ? "bg-gray-800" : "bg-gray-100"} />
                          <DropdownMenuItem 
                            onClick={() => deleteUrl(url.shortCode)} 
                            className="text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-500/10 focus:text-red-700 dark:focus:text-red-400 cursor-pointer transition-colors duration-200"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {/* Created Card */}
                    <div className={cn(
                      "rounded-lg p-3 border transition-all duration-200",
                      isDark 
                        ? "bg-gray-800/50 border-gray-800 hover:border-gray-700" 
                        : "bg-gray-50 border-gray-100 hover:border-gray-200"
                    )}>
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <Calendar className={cn(
                          "w-3 h-3",
                          isDark ? "text-gray-500" : "text-gray-500"
                        )} />
                        <span className={isDark ? "text-gray-500" : "text-gray-500"}>Created</span>
                      </div>
                      <div className={cn(
                        "text-sm font-medium",
                        isDark ? "text-white" : "text-gray-900"
                      )}>
                        {formatDate(url.createdAt)}
                      </div>
                    </div>

                    {/* Total Clicks Card */}
                    <div className={cn(
                      "rounded-lg p-3 border transition-all duration-200",
                      isDark 
                        ? "bg-gray-800/50 border-gray-800 hover:border-gray-700" 
                        : "bg-gray-50 border-gray-100 hover:border-gray-200"
                    )}>
                      <div className="flex items-center gap-2 text-xs mb-1">
                        <MousePointerClick className={cn(
                          "w-3 h-3",
                          isDark ? "text-gray-500" : "text-gray-500"
                        )} />
                        <span className={isDark ? "text-gray-500" : "text-gray-500"}>Total</span>
                      </div>
                      <div className={cn(
                        "text-sm font-medium",
                        isDark ? "text-white" : "text-gray-900"
                      )}>
                        {url.clicks || 0}
                      </div>
                    </div>

                    

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-9 flex-1 text-xs transition-all duration-200",
                          isDark 
                            ? "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-600" 
                            : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                        )}
                        asChild
                      >
                        <Link to={`/dashboard/analytics/${url.shortCode}`}>
                          <BarChart3 className="w-3.5 h-3.5 mr-1" />
                          Analytics
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          "h-9 flex-1 text-xs transition-all duration-200",
                          isDark 
                            ? "bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-600" 
                            : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                        )}
                        asChild
                      >
                        <Link to={`/dashboard/qr-codes/${url.shortCode}`}>
                          <QrCode className="w-3.5 h-3.5 mr-1" />
                          QR
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Additional Meta Info */}
                  {(url.password || url.expiresAt) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "rounded-lg p-3 border",
                        isDark ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-100"
                      )}
                    >
                      <div className="flex flex-wrap gap-4">
                        {url.password && (
                          <div className="flex items-center gap-1.5 text-xs">
                            <Lock className={cn(
                              "w-3.5 h-3.5",
                              isDark ? "text-gray-500" : "text-gray-400"
                            )} />
                            <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                              Password protected
                            </span>
                          </div>
                        )}
                        {url.expiresAt && (
                          <div className="flex items-center gap-1.5 text-xs">
                            <Clock className={cn(
                              "w-3.5 h-3.5",
                              isDark ? "text-gray-500" : "text-gray-400"
                            )} />
                            <span className={isDark ? "text-gray-400" : "text-gray-600"}>
                              Expires {formatDate(url.expiresAt)}
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Mobile Actions with Toggle */}
                <div className={cn(
                  "flex lg:hidden items-center justify-end gap-2 pt-3 border-t transition-all duration-200",
                  isDark ? "border-gray-800" : "border-gray-100"
                )}>
                  {/* Mobile Toggle Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 text-xs transition-all duration-300",
                      isActive
                        ? isDark
                          ? "text-green-400 hover:text-green-300 hover:bg-green-500/10"
                          : "text-green-600 hover:text-green-700 hover:bg-green-50"
                        : isDark
                          ? "text-gray-500 hover:text-gray-400 hover:bg-gray-800"
                          : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                    )}
                    onClick={() => toggleActiveStatus(url)}
                    disabled={togglingId === url.shortCode}
                  >
                    {togglingId === url.shortCode ? (
                      <RefreshCw className="w-3.5 h-3.5 mr-1 animate-spin" />
                    ) : isActive ? (
                      <Power className="w-3.5 h-3.5 mr-1" />
                    ) : (
                      <PowerOff className="w-3.5 h-3.5 mr-1" />
                    )}
                    {isActive ? 'Active' : 'Inactive'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 text-xs transition-all duration-200",
                      isDark 
                        ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    )}
                    onClick={() => copyToClipboard(shortUrl)}
                  >
                    <Copy className="w-3.5 h-3.5 mr-1" />
                    Copy
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "h-8 text-xs transition-all duration-200",
                      isDark 
                        ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    )}
                    onClick={() => handleEditClick(url)}
                  >
                    <Edit className="w-3.5 h-3.5 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    );
  };

  if (loading && urls.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Skeleton className={cn("h-8 w-32", isDark ? "bg-gray-800" : "bg-gray-200")} />
          <Skeleton className={cn("h-8 w-24", isDark ? "bg-gray-800" : "bg-gray-200")} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className={cn("h-24 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-200")} />
          ))}
        </div>
        <Skeleton className={cn("h-12 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-200")} />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className={cn("h-32 rounded-lg", isDark ? "bg-gray-800" : "bg-gray-200")} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className={cn(
          "text-2xl font-bold",
          isDark ? "text-white" : "text-gray-900"
        )}>My Links</h1>
        <p className={cn(
          "text-sm mt-1",
          isDark ? "text-gray-400" : "text-gray-500"
        )}>
          Manage and track all your shortened URLs in one place
        </p>
      </motion.div>

      {/* Stats Cards with Animation */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        {[
          { icon: Link2, color: 'blue', label: 'Total Links', value: totalUrls },
          { icon: MousePointerClick, color: 'green', label: 'Total Clicks', value: stats.totalClicks },
          { icon: Activity, color: 'purple', label: 'Active', value: stats.activeLinks }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "rounded-lg border p-4 transition-all duration-200",
              isDark ? "bg-gray-900 border-gray-800 hover:border-gray-700" : "bg-white border-gray-200 hover:border-gray-300"
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "p-2 rounded-lg transition-all duration-200",
                isDark ? `bg-${stat.color}-500/10` : `bg-${stat.color}-50`
              )}>
                <stat.icon className={cn(
                  "w-4 h-4",
                  isDark ? `text-${stat.color}-400` : `text-${stat.color}-600`
                )} />
              </div>
              <div>
                <div className={cn(
                  "text-sm",
                  isDark ? "text-gray-400" : "text-gray-500"
                )}>{stat.label}</div>
                <div className={cn(
                  "text-2xl font-semibold",
                  isDark ? "text-white" : "text-gray-900"
                )}>{stat.value}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className={cn(
          "rounded-lg border p-4 transition-all duration-300",
          isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
        )}
      >
        <div className="relative">
          <Search className={cn(
            "absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4",
            isDark ? "text-gray-500" : "text-gray-400"
          )} />
          <Input
            placeholder="Search by short code, URL, or title..."
            className={cn(
              "pl-9 h-10 text-sm transition-all duration-200",
              isDark 
                ? "bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 focus:ring-blue-400/20" 
                : "bg-white border-gray-200 text-gray-900 placeholder:text-gray-500 focus:ring-blue-500/20"
            )}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 transition-all duration-200",
                isDark 
                  ? "text-gray-400 hover:text-white hover:bg-gray-800" 
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              )}
              onClick={() => setSearch('')}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-4">
          {/* Filter Dropdown */}
          <Select value={filter} onValueChange={handleFilterChange}>
            <SelectTrigger className={cn(
              "w-[130px] h-9 text-sm transition-all duration-200",
              isDark 
                ? "bg-gray-900 border-gray-800 text-white hover:bg-gray-800" 
                : "bg-white border-gray-200 text-gray-900 hover:bg-gray-50"
            )}>
              <div className="flex items-center gap-2">
                <Filter className={cn(
                  "w-3.5 h-3.5",
                  isDark ? "text-gray-400" : "text-gray-500"
                )} />
                <SelectValue placeholder="All Links" />
              </div>
            </SelectTrigger>
            <SelectContent className={cn(
              isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
            )}>
              {filterOptions.map((option) => (
                <SelectItem 
                  key={option.value} 
                  value={option.value} 
                  className={cn(
                    "cursor-pointer transition-colors duration-200",
                    isDark 
                      ? "text-white focus:bg-gray-800 focus:text-white" 
                      : "text-gray-900 focus:bg-gray-100 focus:text-gray-900"
                  )}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger className={cn(
              "w-[130px] h-9 text-sm transition-all duration-200",
              isDark 
                ? "bg-gray-900 border-gray-800 text-white hover:bg-gray-800" 
                : "bg-white border-gray-200 text-gray-900 hover:bg-gray-50"
            )}>
              <div className="flex items-center gap-2">
                <SortDesc className={cn(
                  "w-3.5 h-3.5",
                  isDark ? "text-gray-400" : "text-gray-500"
                )} />
                <SelectValue placeholder="Newest First" />
              </div>
            </SelectTrigger>
            <SelectContent className={cn(
              isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
            )}>
              {sortOptions.map((option) => (
                <SelectItem 
                  key={option.value} 
                  value={option.value} 
                  className={cn(
                    "cursor-pointer transition-colors duration-200",
                    isDark 
                      ? "text-white focus:bg-gray-800 focus:text-white" 
                      : "text-gray-900 focus:bg-gray-100 focus:text-gray-900"
                  )}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* View Mode Toggle */}
          <div className={cn(
            "flex border rounded-md overflow-hidden transition-all duration-200",
            isDark ? "border-gray-800" : "border-gray-200"
          )}>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              className={cn(
                "rounded-none h-9 w-9 transition-all duration-200",
                viewMode === 'list' 
                  ? isDark
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  : isDark
                    ? "text-gray-400 hover:text-white hover:bg-gray-800"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              )}
              onClick={() => handleViewModeChange('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              className={cn(
                "rounded-none h-9 w-9 transition-all duration-200",
                viewMode === 'grid' 
                  ? isDark
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  : isDark
                    ? "text-gray-400 hover:text-white hover:bg-gray-800"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              )}
              onClick={() => handleViewModeChange('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
          </div>

          {/* Refresh Button */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              setIsTransitioning(true);
              loadUrls();
              setTimeout(() => setIsTransitioning(false), 300);
            }}
            className={cn(
              "h-9 w-9 transition-all duration-200",
              isDark 
                ? "bg-gray-900 border-gray-800 text-gray-400 hover:bg-gray-800 hover:text-white" 
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            )}
            disabled={loading}
          >
            <RefreshCw className={cn("w-4 h-4", (loading || isTransitioning) && "animate-spin")} />
          </Button>

          {/* Create New Link Button */}
          <Button 
            asChild 
            className="bg-blue-600 hover:bg-blue-700 text-white h-9 px-4 ml-auto shadow-sm hover:shadow-md transition-all duration-200"
          >
            <Link to="/dashboard/create" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Create New Link</span>
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Loading Overlay for Transitions */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/5 dark:bg-white/5 pointer-events-none z-50 flex items-center justify-center"
          >
            <div className="bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg">
              <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Links List/Grid */}
      <AnimatePresence mode="wait">
        {urls.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "rounded-lg border p-12 text-center",
              isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
            )}
          >
            <Link2 className={cn(
              "w-12 h-12 mx-auto mb-4",
              isDark ? "text-gray-600" : "text-gray-300"
            )} />
            <h3 className={cn(
              "text-lg font-medium mb-2",
              isDark ? "text-white" : "text-gray-900"
            )}>
              {debouncedSearch ? 'No links found' : 'No links created yet'}
            </h3>
            <p className={cn(
              "text-sm mb-6",
              isDark ? "text-gray-400" : "text-gray-500"
            )}>
              {debouncedSearch 
                ? 'Try adjusting your search or filter'
                : 'Create your first shortened URL to get started'
              }
            </p>
            {debouncedSearch ? (
              <Button 
                onClick={() => {
                  setIsTransitioning(true);
                  setSearch('');
                  setFilter('all');
                  setSortBy('newest');
                  setTimeout(() => setIsTransitioning(false), 300);
                }}
                variant="outline"
                className={cn(
                  "transition-all duration-200",
                  isDark 
                    ? "border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white" 
                    : "border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                )}
              >
                Clear filters
              </Button>
            ) : (
              <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md transition-all duration-200">
                <Link to="/dashboard/create">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Link
                </Link>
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
            {viewMode === 'list' ? <ListView urls={urls} /> : <GridView urls={urls} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className={cn(
            "rounded-lg border p-4",
            isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
          )}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className={cn(
              "text-sm",
              isDark ? "text-gray-400" : "text-gray-500"
            )}>
              Showing {urls.length} of {totalUrls} links
            </p>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => {
                      setIsTransitioning(true);
                      setPage(p => Math.max(1, p - 1));
                      setTimeout(() => setIsTransitioning(false), 300);
                    }}
                    className={cn(
                      "cursor-pointer transition-all duration-200",
                      isDark 
                        ? "bg-gray-900 border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white" 
                        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900",
                      page === 1 && "pointer-events-none opacity-50"
                    )}
                  />
                </PaginationItem>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }
                  
                  if (pageNum > 0 && pageNum <= totalPages) {
                    return (
                      <PaginationItem key={pageNum}>
                        <PaginationLink
                          onClick={() => {
                            setIsTransitioning(true);
                            setPage(pageNum);
                            setTimeout(() => setIsTransitioning(false), 300);
                          }}
                          isActive={pageNum === page}
                          className={cn(
                            "cursor-pointer transition-all duration-200",
                            pageNum === page 
                              ? "bg-blue-600 text-white hover:bg-blue-700" 
                              : isDark
                                ? "bg-gray-900 border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white"
                                : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                          )}
                        >
                          {pageNum}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  }
                  return null;
                })}
                
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => {
                      setIsTransitioning(true);
                      setPage(p => Math.min(totalPages, p + 1));
                      setTimeout(() => setIsTransitioning(false), 300);
                    }}
                    className={cn(
                      "cursor-pointer transition-all duration-200",
                      isDark 
                        ? "bg-gray-900 border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white" 
                        : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-gray-900",
                      page === totalPages && "pointer-events-none opacity-50"
                    )}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </motion.div>
      )}

      <EditUrlModal
        url={editingUrl}
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
}