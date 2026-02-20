// src/pages/DashboardHome.jsx - FIXED VERSION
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
  Plus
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
        description: 'Active links'
      },
      {
        title: 'Total Clicks',
        value: Number(performance.totalClicks) || 0,
        icon: MousePointerClick,
        color: 'green',
        description: 'All time clicks'
      },
      {
        title: 'Unique Visitors',
        value: Number(performance.uniqueClicks) || 0,
        icon: Users,
        color: 'purple',
        description: 'Unique users'
      },
      {
        title: "Today's Clicks",
        value: Number(performance.todayClicks) || 0,
        icon: Zap,
        color: 'yellow',
        description: 'Last 24 hours'
      }
    ];
  };

  const safeNumber = (value) => {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-10 w-72 rounded-xl" />
          <Skeleton className="h-4 w-96" />
        </div>

        {/* Stats Grid Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>

        {/* Main Content Skeleton */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-48 rounded-xl" />
            <Skeleton className="h-64 rounded-xl" />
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your links.
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={refreshing}
            className="hover:bg-primary/5 hover:border-primary/50"
          >
            <RefreshCw className={cn("w-4 h-4 mr-2", refreshing && "animate-spin")} />
            Refresh
          </Button>
          <Button asChild className="bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:scale-105 transition-transform">
            <Link to="/dashboard/create">
              <Plus className="w-4 h-4 mr-2" />
              Create New Link
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold">{formatNumber(stat.value)}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  </div>
                  <div className={cn(
                    "p-3 rounded-xl",
                    `bg-${stat.color}-500/10`
                  )}>
                    <stat.icon className={cn(
                      "w-5 h-5",
                      `text-${stat.color}-500`
                    )} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top URLs Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="border-b border-border/50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    Top Performing URLs
                  </CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/dashboard/links">
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
                <CardDescription>Most clicked links this period</CardDescription>
              </CardHeader>
              
              <CardContent className="p-0">
                {topContent.urls?.length > 0 ? (
                  <div className="divide-y divide-border/50">
                    {topContent.urls.slice(0, 5).map((url, index) => {
                      const clicks = safeNumber(url.clicks);
                      return (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="flex-shrink-0 w-8 text-center">
                              {index === 0 ? (
                                <Crown className="w-5 h-5 text-yellow-500 mx-auto" />
                              ) : (
                                <span className="text-sm font-medium text-muted-foreground">
                                  #{index + 1}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-semibold truncate">
                                  {url.title || 'Untitled URL'}
                                </p>
                                <Badge variant="outline" className="text-xs">
                                  {formatNumber(clicks)} clicks
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Link2 className="w-3 h-3 text-muted-foreground" />
                                <p className="text-xs text-muted-foreground truncate">
                                  /{url.id || url.shortCode}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => copyToClipboard(`${window.location.origin}/${url.shortCode}`)}
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8" asChild>
                                <Link to={`/dashboard/analytics/url/${url.id || url._id}`}>
                                  <ExternalLink className="w-4 h-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="inline-flex p-4 rounded-full bg-muted mb-4">
                      <Link2 className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold mb-1">No URLs yet</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Create your first shortened URL to start tracking
                    </p>
                    <Button asChild>
                      <Link to="/dashboard/create">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Your First Link
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Devices & Browsers Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Device Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="w-5 h-5 text-blue-500" />
                    Device Distribution
                  </CardTitle>
                  <CardDescription>How users access your links</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { type: 'desktop', icon: Monitor, color: 'blue', label: 'Desktop', count: safeNumber(devices.desktop) },
                    { type: 'mobile', icon: Smartphone, color: 'green', label: 'Mobile', count: safeNumber(devices.mobile) },
                    { type: 'tablet', icon: Tablet, color: 'purple', label: 'Tablet', count: safeNumber(devices.tablet) },
                    { type: 'other', icon: Activity, color: 'gray', label: 'Other', count: safeNumber(devices.other) }
                  ].map((device) => {
                    const percentage = totalDeviceClicks > 0 ? (device.count / totalDeviceClicks) * 100 : 0;
                    
                    return (
                      <div key={device.type} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <device.icon className={`w-4 h-4 text-${device.color}-500`} />
                            <span className="font-medium">{device.label}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-bold">{formatNumber(device.count)}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full rounded-full bg-${device.color}-500`}
                          />
                        </div>
                      </div>
                    );
                  })}
                  
                  {totalDeviceClicks === 0 && (
                    <div className="text-center py-6">
                      <Activity className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">No device data available</p>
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
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-orange-500" />
                    Browser Distribution
                  </CardTitle>
                  <CardDescription>Browser usage statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(browsers)
                      .filter(([browser]) => browser !== 'total')
                      .filter(([, count]) => safeNumber(count) > 0)
                      .sort(([, countA], [, countB]) => safeNumber(countB) - safeNumber(countA))
                      .slice(0, 5)
                      .map(([browser, count]) => {
                        const browserCount = safeNumber(count);
                        const browserConfig = {
                          chrome: { color: 'green', label: 'Chrome' },
                          firefox: { color: 'orange', label: 'Firefox' },
                          safari: { color: 'blue', label: 'Safari' },
                          edge: { color: 'blue', label: 'Edge' },
                          opera: { color: 'red', label: 'Opera' },
                          other: { color: 'gray', label: 'Other' }
                        }[browser] || { color: 'gray', label: browser };

                        const percentage = totalClicks > 0 ? (browserCount / totalClicks) * 100 : 0;
                        
                        return (
                          <div key={browser} className="flex items-center justify-between">
                            <span className="font-medium">{browserConfig.label}</span>
                            <div className="flex items-center gap-4">
                              <span className="font-bold">{formatNumber(browserCount)}</span>
                              <span className="text-sm text-muted-foreground w-12 text-right">
                                {percentage.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    
                    {Object.keys(browsers).filter(b => b !== 'total' && safeNumber(browsers[b]) > 0).length === 0 && (
                      <div className="text-center py-6">
                        <Globe className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">No browser data</p>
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
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-500" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription>Top countries by clicks</CardDescription>
              </CardHeader>
              <CardContent>
                {countries.length > 0 ? (
                  <div className="space-y-4">
                    {countries.slice(0, 5).map((country, index) => {
                      const countryClicks = safeNumber(country.clicks);
                      const percentage = totalClicks > 0 ? (countryClicks / totalClicks) * 100 : 0;
                      
                      return (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-8 text-lg">{country.flag || '🌍'}</div>
                          <div className="flex-1">
                            <div className="flex justify-between mb-1">
                              <span className="font-medium">{country.country || 'Unknown'}</span>
                              <span className="font-bold">{formatNumber(countryClicks)}</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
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
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No geographic data available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          {/* Performance Score */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Performance Score</h3>
                  <div className="mt-4 mb-6">
                    <span className="text-5xl font-bold text-primary">
                      {Math.min(Math.round(engagementRate), 100)}
                    </span>
                    <span className="text-lg text-muted-foreground">/100</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Engagement Rate</span>
                      <span className="font-bold">{engagementRate.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${engagementRate}%` }}
                        transition={{ duration: 1 }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                    
                    <div className="flex justify-between text-sm mt-4">
                      <span>Total Clicks</span>
                      <span className="font-bold">{formatNumber(totalClicks)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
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
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-purple-500" />
                    Recent URLs
                  </CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/dashboard/links">
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentUrls.length > 0 ? (
                  recentUrls.map((url, index) => (
                    <div
                      key={url._id || index}
                      className="group p-3 rounded-xl hover:bg-muted/50 transition-all cursor-pointer"
                      onClick={() => copyToClipboard(`${window.location.origin}/${url.shortCode}`)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:scale-110 transition-transform">
                          <Link2 className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-sm truncate">
                              {url.title || 'Untitled URL'}
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {safeNumber(url.clicks)} clicks
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground truncate mt-1">
                            /{url.shortCode}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Created {formatDate(url.createdAt)}
                          </p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(`${window.location.origin}/${url.shortCode}`);
                          }}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No recent URLs</p>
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
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link to="/dashboard/create">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Link
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/dashboard/analytics">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Detailed Analytics
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-start" onClick={handleRefresh}>
                  <RefreshCw className="w-4 h-4 mr-2" />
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