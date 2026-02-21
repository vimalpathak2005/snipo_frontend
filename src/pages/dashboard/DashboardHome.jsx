// src/pages/DashboardHome.jsx - FULLY RESPONSIVE VERSION
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { 
  Link2, 
  MousePointerClick, 
  Users, 
  Zap, 
  TrendingUp, 
  Clock, 
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Activity,
  Copy,
  ExternalLink,
  Calendar,
  ChevronRight,
  Sparkles,
  Target,
  Award,
  Crown,
  Rocket,
  MapPin,
  Eye,
  BarChart3,
  RefreshCw,
  Plus,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { toast } from 'sonner';
import { urlAPI, analyticsAPI } from '@/lib/api';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function DashboardHome() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [recentUrls, setRecentUrls] = useState([]);
  const [showAllCountries, setShowAllCountries] = useState(false);
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://95.216.48.247:5000';

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      const [dashboardRes, urlsRes] = await Promise.all([
        analyticsAPI.getDashboard(),
        urlAPI.getUserUrls({ limit: 8 })
      ]);

      const dashboardData = dashboardRes?.data || dashboardRes || {};
      
      setDashboardData({
        summary: {
          totals: {
            urls: Number(dashboardData.summary?.totals?.urls) || 0,
            activeUrls: Number(dashboardData.summary?.totals?.activeUrls) || 0
          },
          performance: {
            totalClicks: Number(dashboardData.summary?.performance?.totalClicks) || 0,
            uniqueClicks: Number(dashboardData.summary?.performance?.uniqueClicks) || 0,
            todayClicks: Number(dashboardData.summary?.performance?.todayClicks) || 0,
            avgClicksPerUrl: Number(dashboardData.summary?.performance?.avgClicksPerUrl) || 0
          }
        },
        devices: {
          counts: {
            desktop: Number(dashboardData.devices?.counts?.desktop) || 0,
            mobile: Number(dashboardData.devices?.counts?.mobile) || 0,
            tablet: Number(dashboardData.devices?.counts?.tablet) || 0,
            other: Number(dashboardData.devices?.counts?.other) || 0
          }
        },
        browsers: dashboardData.browsers || {},
        countries: Array.isArray(dashboardData.countries) ? dashboardData.countries : [],
        topContent: {
          urls: Array.isArray(dashboardData.topContent?.urls) ? dashboardData.topContent.urls : []
        }
      });

      const urlsData = urlsRes?.data || urlsRes;
      const urls = Array.isArray(urlsData) 
        ? urlsData 
        : (urlsData?.urls || urlsData?.data || []);
      
      setRecentUrls(urls.slice(0, 5));

    } catch (error) {
      console.error('Failed to load dashboard:', error);
      toast.error('Failed to load dashboard data');
      
      setDashboardData({
        summary: {
          totals: { urls: 0, activeUrls: 0 },
          performance: { 
            totalClicks: 0, 
            uniqueClicks: 0, 
            todayClicks: 0,
            avgClicksPerUrl: 0
          }
        },
        devices: { counts: { desktop: 0, mobile: 0, tablet: 0, other: 0 } },
        browsers: {},
        countries: [],
        topContent: { urls: [] }
      });
      setRecentUrls([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const formatNumber = (num) => {
    if (num === null || num === undefined) return '0';
    const value = Number(num);
    if (isNaN(value)) return '0';
    if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
    if (value >= 1000) return (value / 1000).toFixed(1) + 'K';
    return value.toString();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 7) return `${diffDays} days ago`;
      return date.toLocaleDateString();
    } catch (e) {
      return 'Unknown';
    }
  };

  const getStats = () => {
    if (!dashboardData) return [];
    
    const summary = dashboardData.summary || {};
    const totals = summary.totals || {};
    const performance = summary.performance || {};
    
    return [
      {
        title: 'Total URLs',
        value: Number(totals.urls) || 0,
        icon: Link2,
        color: 'blue',
        description: 'Active links',
        bgClass: 'bg-blue-500/10',
        textClass: 'text-blue-500'
      },
      {
        title: 'Total Clicks',
        value: Number(performance.totalClicks) || 0,
        icon: MousePointerClick,
        color: 'green',
        description: 'All time clicks',
        bgClass: 'bg-green-500/10',
        textClass: 'text-green-500'
      },
      {
        title: 'Unique Visitors',
        value: Number(performance.uniqueClicks) || 0,
        icon: Users,
        color: 'purple',
        description: 'Unique users',
        bgClass: 'bg-purple-500/10',
        textClass: 'text-purple-500'
      },
      {
        title: "Today's Clicks",
        value: Number(performance.todayClicks) || 0,
        icon: Zap,
        color: 'yellow',
        description: 'Last 24 hours',
        bgClass: 'bg-yellow-500/10',
        textClass: 'text-yellow-500'
      }
    ];
  };

  const safeNumber = (value) => {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  const getDeviceIcon = (type) => {
    switch(type) {
      case 'desktop': return Monitor;
      case 'mobile': return Smartphone;
      case 'tablet': return Tablet;
      default: return Activity;
    }
  };

  const getBrowserColor = (browser) => {
    const colors = {
      chrome: 'green',
      firefox: 'orange',
      safari: 'blue',
      edge: 'blue',
      opera: 'red',
      other: 'gray'
    };
    return colors[browser] || 'gray';
  };

  const getBrowserLabel = (browser) => {
    const labels = {
      chrome: 'Chrome',
      firefox: 'Firefox',
      safari: 'Safari',
      edge: 'Edge',
      opera: 'Opera',
      other: 'Other'
    };
    return labels[browser] || browser;
  };

  if (loading) {
    return (
      <div className="space-y-4 sm:space-y-6">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-8 sm:h-10 w-48 sm:w-72 rounded-xl" />
          <Skeleton className="h-3 sm:h-4 w-64 sm:w-96" />
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 sm:h-32 rounded-xl" />
          ))}
        </div>

        {/* Main Content Skeleton */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Skeleton className="h-48 sm:h-64 rounded-xl" />
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
              <Skeleton className="h-48 sm:h-56 rounded-xl" />
              <Skeleton className="h-48 sm:h-56 rounded-xl" />
            </div>
            <Skeleton className="h-48 sm:h-56 rounded-xl" />
          </div>
          <div className="space-y-4 sm:space-y-6">
            <Skeleton className="h-48 sm:h-56 rounded-xl" />
            <Skeleton className="h-56 sm:h-64 rounded-xl" />
            <Skeleton className="h-32 sm:h-40 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const stats = getStats();
  const performance = dashboardData?.summary?.performance || {};
  const devices = dashboardData?.devices?.counts || {};
  const browsers = dashboardData?.browsers || {};
  const topContent = dashboardData?.topContent || {};
  const countries = dashboardData?.countries || [];

  const totalDeviceClicks = safeNumber(devices.desktop) + safeNumber(devices.mobile) + safeNumber(devices.tablet) + safeNumber(devices.other);
  const totalClicks = safeNumber(performance.totalClicks);
  const uniqueClicks = safeNumber(performance.uniqueClicks);
  const engagementRate = totalClicks > 0 ? (uniqueClicks / totalClicks) * 100 : 0;

  const displayedCountries = showAllCountries ? countries : countries.slice(0, 5);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Welcome back! Here's what's happening with your links.
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="hover:bg-primary/5 hover:border-primary/50 h-9 sm:h-10"
          >
            <RefreshCw className={cn("w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2", refreshing && "animate-spin")} />
            <span className="hidden sm:inline">Refresh</span>
            <span className="sm:hidden">Sync</span>
          </Button>
          <Button 
            size="sm"
            asChild 
            className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-transform h-9 sm:h-10"
          >
            <Link to="/dashboard/create">
              <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Create New Link</span>
              <span className="sm:hidden">Create</span>
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all h-full">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 sm:space-y-2">
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-xl sm:text-2xl lg:text-3xl font-bold">{formatNumber(stat.value)}</p>
                    <p className="text-xs text-muted-foreground hidden sm:block">{stat.description}</p>
                  </div>
                  <div className={cn("p-2 sm:p-3 rounded-xl", stat.bgClass)}>
                    <stat.icon className={cn("w-4 h-4 sm:w-5 sm:h-5", stat.textClass)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* Top URLs Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="border-b border-border/50 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
                      Top Performing URLs
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Most clicked links this period
                    </CardDescription>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/dashboard/links">
                      View All
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                {topContent.urls?.length > 0 ? (
                  <div className="divide-y divide-border/50">
                    {topContent.urls.slice(0, 5).map((url, index) => {
                      const clicks = safeNumber(url.clicks);
                      return (
                        <div
                          key={index}
                          className="p-3 sm:p-4 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-2 sm:gap-4">
                            <div className="flex-shrink-0 w-6 sm:w-8 text-center">
                              {index === 0 ? (
                                <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 mx-auto" />
                              ) : (
                                <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                                  #{index + 1}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                                <p className="font-semibold text-sm truncate max-w-[120px] sm:max-w-none">
                                  {url.title || 'Untitled URL'}
                                </p>
                                <Badge variant="outline" className="text-xs w-fit">
                                  {formatNumber(clicks)} clicks
                                </Badge>
                              </div>
                              <div className="flex items-center gap-1 mt-0.5 sm:mt-1">
                                <Link2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-muted-foreground flex-shrink-0" />
                                <p className="text-xs text-muted-foreground truncate">
                                  /{url.id || url.shortCode}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 sm:h-8 sm:w-8"
                                onClick={() => copyToClipboard(`${API_BASE_URL}/${url.shortCode}`)}
                              >
                                <Copy className="w-3 h-3 sm:w-4 sm:h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-7 w-7 sm:h-8 sm:w-8" asChild>
                                <Link to={`/dashboard/analytics/url/${url.id || url._id}`}>
                                  <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 sm:py-12">
                    <div className="inline-flex p-3 sm:p-4 rounded-full bg-muted mb-3 sm:mb-4">
                      <Link2 className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base mb-1">No URLs yet</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 px-4">
                      Create your first shortened URL to start tracking
                    </p>
                    <Button size="sm" asChild>
                      <Link to="/dashboard/create">
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                        Create Link
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Devices & Browsers Grid */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
            {/* Device Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Monitor className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                    Device Distribution
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    How users access your links
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-3 sm:space-y-4">
                  {[
                    { type: 'desktop', label: 'Desktop', count: safeNumber(devices.desktop) },
                    { type: 'mobile', label: 'Mobile', count: safeNumber(devices.mobile) },
                    { type: 'tablet', label: 'Tablet', count: safeNumber(devices.tablet) },
                    { type: 'other', label: 'Other', count: safeNumber(devices.other) }
                  ].map((device) => {
                    const percentage = totalDeviceClicks > 0 ? (device.count / totalDeviceClicks) * 100 : 0;
                    const Icon = getDeviceIcon(device.type);
                    
                    return (
                      <div key={device.type} className="space-y-1 sm:space-y-2">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <Icon className={`w-3 h-3 sm:w-4 sm:h-4 text-${device.type === 'desktop' ? 'blue' : device.type === 'mobile' ? 'green' : device.type === 'tablet' ? 'purple' : 'gray'}-500`} />
                            <span className="font-medium">{device.label}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-bold">{formatNumber(device.count)}</span>
                            <span className="text-xs text-muted-foreground ml-1 sm:ml-2">
                              ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                        </div>
                        <div className="h-1.5 sm:h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={cn(
                              "h-full rounded-full",
                              device.type === 'desktop' ? "bg-blue-500" :
                              device.type === 'mobile' ? "bg-green-500" :
                              device.type === 'tablet' ? "bg-purple-500" : "bg-gray-500"
                            )}
                          />
                        </div>
                      </div>
                    );
                  })}
                  
                  {totalDeviceClicks === 0 && (
                    <div className="text-center py-4 sm:py-6">
                      <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs sm:text-sm text-muted-foreground">No device data available</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Browser Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
                <CardHeader className="p-4 sm:p-6">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                    Browser Distribution
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm">
                    Browser usage statistics
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                  <div className="space-y-2 sm:space-y-3">
                    {Object.entries(browsers)
                      .filter(([browser]) => browser !== 'total')
                      .filter(([, count]) => safeNumber(count) > 0)
                      .sort(([, countA], [, countB]) => safeNumber(countB) - safeNumber(countA))
                      .slice(0, 5)
                      .map(([browser, count]) => {
                        const browserCount = safeNumber(count);
                        const percentage = totalClicks > 0 ? (browserCount / totalClicks) * 100 : 0;
                        const color = getBrowserColor(browser);
                        
                        return (
                          <div key={browser} className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="font-medium">{getBrowserLabel(browser)}</span>
                            <div className="flex items-center gap-2 sm:gap-4">
                              <span className="font-bold">{formatNumber(browserCount)}</span>
                              <span className="text-xs text-muted-foreground w-10 sm:w-12 text-right">
                                {percentage.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    
                    {Object.keys(browsers).filter(b => b !== 'total' && safeNumber(browsers[b]) > 0).length === 0 && (
                      <div className="text-center py-4 sm:py-6">
                        <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-xs sm:text-sm text-muted-foreground">No browser data</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Geographic Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  Top countries by clicks
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                {countries.length > 0 ? (
                  <div className="space-y-3 sm:space-y-4">
                    {displayedCountries.map((country, index) => {
                      const countryClicks = safeNumber(country.clicks);
                      const percentage = totalClicks > 0 ? (countryClicks / totalClicks) * 100 : 0;
                      
                      return (
                        <div key={index} className="flex items-center gap-2 sm:gap-3">
                          <div className="w-6 sm:w-8 text-base sm:text-lg">{country.flag || '🌍'}</div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-medium text-xs sm:text-sm truncate max-w-[80px] sm:max-w-none">
                                {country.country || 'Unknown'}
                              </span>
                              <span className="font-bold text-xs sm:text-sm">{formatNumber(countryClicks)}</span>
                            </div>
                            <div className="h-1.5 sm:h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 1 }}
                                className="h-full rounded-full bg-indigo-500"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    
                    {countries.length > 5 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAllCountries(!showAllCountries)}
                        className="w-full mt-2 text-xs sm:text-sm"
                      >
                        {showAllCountries ? 'Show Less' : `Show ${countries.length - 5} More`}
                        <ChevronDown className={cn(
                          "w-3 h-3 sm:w-4 sm:h-4 ml-1 transition-transform",
                          showAllCountries && "rotate-180"
                        )} />
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-4 sm:py-6">
                    <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-muted-foreground">No geographic data available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-4 sm:space-y-6">
          {/* Performance Score */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 sm:p-6">
                <div className="text-center">
                  <div className="inline-flex p-2 sm:p-4 rounded-full bg-primary/10 mb-2 sm:mb-4">
                    <Target className="w-5 h-5 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold">Performance Score</h3>
                  <div className="mt-2 sm:mt-4 mb-3 sm:mb-6">
                    <span className="text-3xl sm:text-5xl font-bold text-primary">
                      {Math.min(Math.round(engagementRate), 100)}
                    </span>
                    <span className="text-base sm:text-lg text-muted-foreground">/100</span>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>Engagement Rate</span>
                      <span className="font-bold">{engagementRate.toFixed(1)}%</span>
                    </div>
                    <div className="h-1.5 sm:h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${engagementRate}%` }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                    
                    <div className="flex justify-between text-xs sm:text-sm mt-2 sm:mt-4">
                      <span>Total Clicks</span>
                      <span className="font-bold">{formatNumber(totalClicks)}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span>Unique Visitors</span>
                      <span className="font-bold">{formatNumber(uniqueClicks)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent URLs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
                    Recent URLs
                  </CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/dashboard/links">
                      View All
                      <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-2 sm:space-y-3">
                {recentUrls.length > 0 ? (
                  recentUrls.map((url, index) => (
                    <div
                      key={url._id || index}
                      className="group p-2 sm:p-3 rounded-xl hover:bg-muted/50 transition-all cursor-pointer"
                      onClick={() => copyToClipboard(`${window.location.origin}/${url.shortCode}`)}
                    >
                      <div className="flex items-start gap-2 sm:gap-3">
                        <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10 group-hover:scale-110 transition-transform flex-shrink-0">
                          <Link2 className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <p className="font-semibold text-xs sm:text-sm truncate max-w-[100px] sm:max-w-[150px]">
                              {url.title || 'Untitled URL'}
                            </p>
                            <Badge variant="outline" className="text-[10px] sm:text-xs px-1 py-0">
                              {safeNumber(url.clicks)} clicks
                            </Badge>
                          </div>
                          <p className="text-[10px] sm:text-xs text-muted-foreground truncate mt-0.5">
                            /{url.shortCode}
                          </p>
                          <p className="text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                            {formatDate(url.createdAt)}
                          </p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6 sm:h-7 sm:w-7 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(`${window.location.origin}/${url.shortCode}`);
                          }}
                        >
                          <Copy className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 sm:py-6">
                    <Clock className="w-5 h-5 sm:w-8 sm:h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-muted-foreground">No recent URLs</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm border-primary/20">
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0 space-y-2 sm:space-y-3">
                <Button className="w-full justify-start text-xs sm:text-sm h-8 sm:h-10" asChild>
                  <Link to="/dashboard/create">
                    <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    Create New Link
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start text-xs sm:text-sm h-8 sm:h-10" asChild>
                  <Link to="/dashboard/analytics">
                    <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    View Detailed Analytics
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-xs sm:text-sm h-8 sm:h-10" 
                  onClick={handleRefresh}
                  disabled={refreshing}
                >
                  <RefreshCw className={cn("w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2", refreshing && "animate-spin")} />
                  Refresh Data
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}