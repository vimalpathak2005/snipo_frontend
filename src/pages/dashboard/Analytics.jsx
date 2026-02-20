// src/components/Analytics.jsx - COMPLETE REWRITE WITH PAGE ANALYTICS
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { 
  BarChart3, 
  Globe, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Users, 
  Calendar, 
  Clock, 
  Download, 
  RefreshCw,
  Link as LinkIcon,
  Eye,
  TrendingUp,
  MapPin,
  MousePointerClick,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  PieChart,
  LineChart,
  Target,
  Share2,
  QrCode,
  Chrome,
  FileText,
  Home,
  Filter,
  ArrowLeft,
  ChevronRight,
  Zap,
  Sparkles
} from 'lucide-react';
import { analyticsAPI, urlAPI, pagesAPI } from '@/lib/api';
import { formatDistanceToNow, format, isValid } from 'date-fns';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const Analytics = () => {
  const { shortCode, pageId } = useParams();
  const navigate = useNavigate();
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');
  const [activeTab, setActiveTab] = useState('overview');

  const isDashboardAnalytics = !shortCode && !pageId;
  const isPageAnalytics = !!pageId;

useEffect(() => {
  console.log('Analytics params:', { shortCode, pageId, timeRange });
  fetchAnalytics();
}, [shortCode, pageId, timeRange]);
 const fetchAnalytics = async () => {
  setLoading(true);
  setError(null);
  try {
    let response;
    
    if (isPageAnalytics) {
      console.log('Fetching page analytics for:', pageId);
      response = await pagesAPI.getPageAnalytics(pageId, { period: timeRange });
    } else if (shortCode) {
      console.log('Fetching URL analytics for:', shortCode);
      response = await analyticsAPI.getUrlAnalytics(shortCode, timeRange);
    } else {
      console.log('Fetching dashboard analytics');
      response = await analyticsAPI.getDashboard();
    }
    
    console.log('Raw API Response:', response);
    
    if (response?.error || response?.success === false) {
      throw new Error(response.error || 'Failed to load analytics');
    }
    
    const rawData = response?.data || response || {};
    console.log('Raw data extracted:', rawData);
    
    // Process and normalize data based on type
    const processedData = processAnalyticsData(rawData, isPageAnalytics, isDashboardAnalytics);
    console.log('Processed data:', processedData);
    
    setAnalyticsData(processedData);
    
  } catch (err) {
    console.error('Error fetching analytics:', err);
    setError(err.message || 'Failed to load analytics');
    toast.error('Failed to load analytics data');
  } finally {
    setLoading(false);
  }
};
  const processAnalyticsData = (rawData, isPage = false, isDashboard = false) => {
    console.log('Processing data:', { rawData, isPage, isDashboard });
    
    if (!rawData || Object.keys(rawData).length === 0) {
      return createEmptyData(isPage);
    }
    
    if (isDashboard) {
      return processDashboardData(rawData);
    } else if (isPage) {
      return processPageData(rawData);
    } else {
      return processUrlData(rawData);
    }
  };

const processDashboardData = (data) => {
  console.log('Processing dashboard data:', data);
  
  // Extract summary and performance data
  const summary = data.summary || {};
  const performance = summary.performance || {};
  const totals = summary.totals || {};
  
  return {
    summary: {
      // Map backend fields to what frontend expects
      totalClicks: performance.combinedTotal || performance.totalClicks || 0,
      uniqueClicks: performance.combinedUnique || performance.uniqueClicks || 0,
      uniqueRate: performance.uniqueRate || 
        (performance.totalClicks > 0 
          ? ((performance.uniqueClicks || 0) / performance.totalClicks * 100).toFixed(1) 
          : 0),
      avgClicksPerDay: performance.avgClicksPerUrl || 0,
      clicks24h: performance.todayClicks || performance.todayVisits || 0,
      totalUrls: totals.urls || 0,
      totalPages: totals.pages || 0,
      publishedPages: totals.publishedPages || 0,
      activeUrls: totals.activeUrls || 0
    },
    devices: data.devices?.counts || data.devices || { desktop: 0, mobile: 0, tablet: 0, other: 0 },
    browsers: data.browsers || { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 },
    countries: data.countries || [],
    referrers: data.referrers || [],
    recentClicks: data.recentActivity?.urlClicks || [],
    recentVisits: data.recentActivity?.pageVisits || [],
    urls: data.topContent?.urls || [],
    pages: data.topContent?.pages || [],
    timeline: data.timeline || {}
  };
};

 const processPageData = (data) => {
  console.log('Processing page data:', data);
  
  const page = data.page || {};
  const analytics = data.analytics || {};
  const summary = analytics.summary || {};
  
  return {
    pageInfo: {
      id: page.id || page._id,
      title: page.title || 'Untitled Page',
      shortId: page.shortId,
      createdAt: page.createdAt,
      views: page.views || 0,
      isPublished: page.isPublished || false,
      templateId: page.templateId
    },
    summary: {
      totalVisits: summary.totalVisits || 0,
      uniqueVisits: summary.uniqueVisits || 0,
      uniqueRate: summary.uniqueRate || 0,
      avgVisitsPerDay: summary.avgVisitsPerDay || 0,
      avgDuration: summary.avgDuration || 0,
      totalDuration: summary.totalDuration || 0,
      visits24h: summary.todayVisits || 0
    },
    devices: analytics.devices || { desktop: 0, mobile: 0, tablet: 0, other: 0 },
    browsers: analytics.browsers || { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 },
    countries: (analytics.countries || []).map(c => ({
      country: c.country || 'Unknown',
      visits: c.visits || 0,
      clicks: c.clicks || 0
    })),
    referrers: analytics.referrers || [],
    recentVisits: analytics.recentVisits || [],
    timeline: analytics.timeline || {}
  };
};

 const processUrlData = (data) => {
  console.log('Processing URL data:', data);
  
  const url = data.url || {};
  const analytics = data.analytics || {};
  const summary = analytics.summary || {};
  
  return {
    urlInfo: {
      shortCode: url.shortCode,
      title: url.title || 'Untitled URL',
      originalUrl: url.originalUrl,
      createdAt: url.createdAt,
      clicks: url.clicks || 0,
      hasPassword: url.hasPassword || false,
      isActive: url.isActive !== false
    },
    summary: {
      totalClicks: summary.totalClicks || 0,
      uniqueClicks: summary.uniqueClicks || 0,
      uniqueRate: summary.uniqueRate || 0,
      avgClicksPerDay: summary.avgClicksPerDay || 0,
      clicks24h: summary.todayClicks || 0,
      lastClicked: summary.lastClicked
    },
    devices: analytics.devices || { desktop: 0, mobile: 0, tablet: 0, other: 0 },
    browsers: analytics.browsers || { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 },
    countries: (analytics.countries || []).map(c => ({
      country: c.country || 'Unknown',
      clicks: c.clicks || 0,
      visits: c.visits || 0
    })),
    referrers: analytics.referrers || [],
    recentClicks: analytics.recentClicks || [],
    timeline: analytics.timeline || {}
  };
};

const createEmptyData = (isPage = false) => {
  if (isPage) {
    return {
      pageInfo: {
        id: '',
        title: 'Untitled Page',
        shortId: '',
        createdAt: null,
        views: 0,
        isPublished: false
      },
      summary: {
        totalVisits: 0,
        uniqueVisits: 0,
        uniqueRate: 0,
        avgVisitsPerDay: 0,
        avgDuration: 0,
        visits24h: 0
      },
      devices: { desktop: 0, mobile: 0, tablet: 0, other: 0 },
      browsers: { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 },
      countries: [],
      referrers: [],
      recentVisits: []
    };
  }
  
  return {
    summary: {
      totalClicks: 0,
      uniqueClicks: 0,
      uniqueRate: 0,
      avgClicksPerDay: 0,
      clicks24h: 0,
      totalUrls: 0,
      totalPages: 0,
      publishedPages: 0
    },
    devices: { desktop: 0, mobile: 0, tablet: 0, other: 0 },
    browsers: { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 },
    countries: [],
    referrers: [],
    recentClicks: [],
    urls: [],
    pages: []
  };
};
  const downloadCSV = () => {
    if (!analyticsData) return;
    
    let headers = [];
    let rows = [];
    
    if (isDashboardAnalytics) {
      headers = ['Metric', 'Value'];
      rows = [
        ['Total URLs', analyticsData.summary.totalUrls || 0],
        ['Total Pages', analyticsData.summary.totalPages || 0],
        ['Total Clicks', analyticsData.summary.totalClicks || 0],
        ['Unique Visitors', analyticsData.summary.uniqueClicks || 0],
        ['24h Clicks', analyticsData.summary.clicks24h || 0],
        ['Unique Rate', `${analyticsData.summary.uniqueRate || 0}%`],
        ['Desktop Clicks', analyticsData.devices.desktop || 0],
        ['Mobile Clicks', analyticsData.devices.mobile || 0],
        ['Tablet Clicks', analyticsData.devices.tablet || 0],
      ];
    } else if (isPageAnalytics) {
      headers = ['Metric', 'Value'];
      rows = [
        ['Page Title', analyticsData.pageInfo.title],
        ['Total Visits', analyticsData.summary.totalVisits || 0],
        ['Unique Visitors', analyticsData.summary.uniqueVisits || 0],
        ['Unique Rate', `${analyticsData.summary.uniqueRate || 0}%`],
        ['Avg Duration', `${Math.round(analyticsData.summary.avgDuration || 0)}s`],
        ['24h Visits', analyticsData.summary.visits24h || 0],
        ['Desktop Visits', analyticsData.devices.desktop || 0],
        ['Mobile Visits', analyticsData.devices.mobile || 0],
        ['Tablet Visits', analyticsData.devices.tablet || 0],
      ];
    } else {
      headers = ['Metric', 'Value'];
      rows = [
        ['URL Title', analyticsData.urlInfo.title],
        ['Total Clicks', analyticsData.summary.totalClicks || 0],
        ['Unique Clicks', analyticsData.summary.uniqueClicks || 0],
        ['Unique Rate', `${analyticsData.summary.uniqueRate || 0}%`],
        ['Avg Clicks/Day', analyticsData.summary.avgClicksPerDay || 0],
        ['24h Clicks', analyticsData.summary.clicks24h || 0],
        ['Desktop Clicks', analyticsData.devices.desktop || 0],
        ['Mobile Clicks', analyticsData.devices.mobile || 0],
        ['Tablet Clicks', analyticsData.devices.tablet || 0],
      ];
    }

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isDashboardAnalytics 
      ? `dashboard-analytics-${format(new Date(), 'yyyy-MM-dd')}.csv`
      : isPageAnalytics
        ? `page-analytics-${analyticsData.pageInfo.shortId}-${format(new Date(), 'yyyy-MM-dd')}.csv`
        : `analytics-${analyticsData.urlInfo.shortCode}-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast.success('Analytics data downloaded as CSV');
  };

  const openInNewTab = () => {
    if (isPageAnalytics) {
      const baseUrl = window.location.origin.includes('localhost') 
        ? 'http://localhost:5000'
        : window.location.origin;
      window.open(`${baseUrl}/m/${analyticsData.pageInfo.shortId}`, '_blank');
    } else if (shortCode) {
      const baseUrl = window.location.origin.includes('localhost') 
        ? 'http://localhost:5000'
        : window.location.origin;
      window.open(`${baseUrl}/${shortCode}`, '_blank');
    }
  };

  const getQRCode = async () => {
    if (shortCode) {
      try {
        const result = await urlAPI.getQRCode(shortCode);
        if (result.success && result.data?.qrCodeUrl) {
          window.open(result.data.qrCodeUrl, '_blank');
        }
      } catch (err) {
        toast.error('Failed to get QR code');
      }
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

const getStatCards = () => {
  if (!analyticsData) return [];
  
  if (isDashboardAnalytics) {
    return [
      {
        title: 'Total URLs',
        value: analyticsData.summary.totalUrls || 0,
        icon: LinkIcon,
        color: 'text-blue-500',
        description: 'Active links'
      },
      {
        title: 'Total Clicks',
        value: analyticsData.summary.totalClicks || 0,
        icon: MousePointerClick,
        color: 'text-green-500',
        description: 'All time clicks'
      },
      {
        title: 'Unique Visitors',
        value: analyticsData.summary.uniqueClicks || 0,
        icon: Users,
        color: 'text-purple-500',
        description: 'Unique users'
      },
      {
        title: '24h Activity',
        value: analyticsData.summary.clicks24h || 0,
        icon: Zap,
        color: 'text-yellow-500',
        description: 'Today\'s clicks'
      }
    ];
  } else if (isPageAnalytics) {
    return [
      {
        title: 'Total Visits',
        value: analyticsData.summary.totalVisits || 0,
        icon: Eye,
        color: 'text-blue-500',
        description: 'Page views'
      },
      {
        title: 'Unique Visitors',
        value: analyticsData.summary.uniqueVisits || 0,
        icon: Users,
        color: 'text-green-500',
        description: 'Unique users'
      },
      {
        title: 'Avg Duration',
        value: analyticsData.summary.avgDuration ? `${Math.round(analyticsData.summary.avgDuration)}s` : '0s',
        icon: Clock,
        color: 'text-purple-500',
        description: 'Time on page'
      },
      {
        title: '24h Visits',
        value: analyticsData.summary.visits24h || 0,
        icon: Zap,
        color: 'text-yellow-500',
        description: 'Today\'s visits'
      }
    ];
  } else {
    return [
      {
        title: 'Total Clicks',
        value: analyticsData.summary.totalClicks || 0,
        icon: MousePointerClick,
        color: 'text-blue-500',
        description: 'All time clicks'
      },
      {
        title: 'Unique Clicks',
        value: analyticsData.summary.uniqueClicks || 0,
        icon: Users,
        color: 'text-green-500',
        description: 'Unique visitors'
      },
      {
        title: 'Unique Rate',
        value: analyticsData.summary.uniqueRate ? `${analyticsData.summary.uniqueRate}%` : '0%',
        icon: TrendingUp,
        color: 'text-purple-500',
        description: 'Engagement rate'
      },
      {
        title: '24h Clicks',
        value: analyticsData.summary.clicks24h || 0,
        icon: Zap,
        color: 'text-yellow-500',
        description: 'Today\'s activity'
      }
    ];
  }
};

  const getTitle = () => {
    if (isDashboardAnalytics) return 'Dashboard Analytics';
    if (isPageAnalytics) return `Page Analytics: ${analyticsData?.pageInfo?.title || 'Loading...'}`;
    return `URL Analytics: /${shortCode}`;
  };

  const getDescription = () => {
    if (isDashboardAnalytics) return 'Track overall performance across all your links and pages';
    if (isPageAnalytics) return 'Track page visits, engagement, and audience metrics';
    return 'Track clicks, audience, and performance metrics';
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <Card className="border-destructive/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Activity className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Failed to Load Analytics</h3>
              <p className="text-muted-foreground mb-4">{error}</p>
              <div className="flex gap-3 justify-center">
                <Button onClick={fetchAnalytics}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <Button variant="outline" onClick={() => navigate(-1)}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Go Back
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="space-y-6">
        <Card className="border-border/50 bg-card/50">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Analytics Data</h3>
              <p className="text-muted-foreground mb-4">
                {isDashboardAnalytics 
                  ? "Create your first link or page to start tracking analytics"
                  : "Analytics data will appear once you get visits."
                }
              </p>
              {!isDashboardAnalytics && (
                <Button onClick={() => navigate('/dashboard/analytics')}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statCards = getStatCards();
  const countries = analyticsData.countries || [];
  const devices = analyticsData.devices || { desktop: 0, mobile: 0, tablet: 0, other: 0 };
  const browsers = analyticsData.browsers || { chrome: 0, firefox: 0, safari: 0, edge: 0, other: 0 };
  const recentActivity = isPageAnalytics ? analyticsData.recentVisits : analyticsData.recentClicks;

  const totalDeviceCount = devices.desktop + devices.mobile + devices.tablet + devices.other;
  const devicePercentages = {
    desktop: totalDeviceCount > 0 ? ((devices.desktop / totalDeviceCount) * 100).toFixed(1) : 0,
    mobile: totalDeviceCount > 0 ? ((devices.mobile / totalDeviceCount) * 100).toFixed(1) : 0,
    tablet: totalDeviceCount > 0 ? ((devices.tablet / totalDeviceCount) * 100).toFixed(1) : 0,
    other: totalDeviceCount > 0 ? ((devices.other / totalDeviceCount) * 100).toFixed(1) : 0,
  };

  const timeRanges = [
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: 'all', label: 'All Time' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{getTitle()}</h1>
            <p className="text-muted-foreground mt-2">{getDescription()}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={downloadCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" onClick={fetchAnalytics}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
        
        {/* Time Range Selector */}
        <div className="flex flex-wrap gap-2">
          {timeRanges.map((range) => (
            <Button
              key={range.value}
              variant={timeRange === range.value ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange(range.value)}
              className="rounded-full"
            >
              {range.label}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border/50 bg-card/50 hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{formatNumber(stat.value)}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {stat.description}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg ${stat.color.replace('text', 'bg')}/10`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 bg-card/50 backdrop-blur-sm border-border/50">
          <TabsTrigger value="overview" className="data-[state=active]:bg-primary">
            <Activity className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="devices" className="data-[state=active]:bg-blue-500">
            <Smartphone className="w-4 h-4 mr-2" />
            Devices
          </TabsTrigger>
          <TabsTrigger value="geography" className="data-[state=active]:bg-green-500">
            <Globe className="w-4 h-4 mr-2" />
            Geography
          </TabsTrigger>
          <TabsTrigger value="recent" className="data-[state=active]:bg-purple-500">
            <Clock className="w-4 h-4 mr-2" />
            Recent
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Countries */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-green-500" />
                  Top Countries
                </CardTitle>
                <CardDescription>
                  Distribution by location
                </CardDescription>
              </CardHeader>
              <CardContent>
                {countries.length > 0 ? (
                  <div className="space-y-4">
                    {countries.slice(0, 5).map((country, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{country.country || 'Unknown'}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-semibold">{country.visits || country.clicks || 0}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              {isPageAnalytics 
                                ? `${((country.visits || 0) / (analyticsData.summary.totalVisits || 1) * 100).toFixed(1)}%`
                                : `${((country.clicks || 0) / (analyticsData.summary.totalClicks || 1) * 100).toFixed(1)}%`
                              }
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                            style={{ 
                              width: isPageAnalytics
                                ? `${((country.visits || 0) / (analyticsData.summary.totalVisits || 1) * 100)}%`
                                : `${((country.clicks || 0) / (analyticsData.summary.totalClicks || 1) * 100)}%`
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Globe className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">No geographic data available</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Devices */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-blue-500" />
                  Device Distribution
                </CardTitle>
                <CardDescription>
                  How users access your content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(devices).map(([device, count]) => (
                    count > 0 && (
                      <div key={device} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {device === 'desktop' && <Monitor className="w-4 h-4 text-blue-500" />}
                            {device === 'mobile' && <Smartphone className="w-4 h-4 text-green-500" />}
                            {device === 'tablet' && <Tablet className="w-4 h-4 text-purple-500" />}
                            {device === 'other' && <Activity className="w-4 h-4 text-gray-500" />}
                            <span className="font-medium capitalize">{device}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-semibold">{count}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              {devicePercentages[device]}%
                            </span>
                          </div>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                            style={{ width: `${devicePercentages[device]}%` }}
                          />
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Devices Tab */}
        <TabsContent value="devices" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Detailed Device Breakdown */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-orange-500" />
                  Device Breakdown
                </CardTitle>
                <CardDescription>
                  Detailed device usage statistics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(devices).map(([device, count]) => (
                    <div key={device} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "p-2 rounded-lg",
                            device === 'desktop' && "bg-blue-500/10 text-blue-600",
                            device === 'mobile' && "bg-green-500/10 text-green-600",
                            device === 'tablet' && "bg-purple-500/10 text-purple-600",
                            device === 'other' && "bg-gray-500/10 text-gray-600"
                          )}>
                            {device === 'desktop' && <Monitor className="w-5 h-5" />}
                            {device === 'mobile' && <Smartphone className="w-5 h-5" />}
                            {device === 'tablet' && <Tablet className="w-5 h-5" />}
                            {device === 'other' && <Activity className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="font-semibold capitalize">{device}</p>
                            <p className="text-sm text-muted-foreground">
                              {devicePercentages[device]}% of total
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold">{count}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Browser Distribution */}
            <Card className="border-border/50 bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Chrome className="w-5 h-5 text-red-500" />
                  Browser Distribution
                </CardTitle>
                <CardDescription>
                  Which browsers visitors are using
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(browsers)
                    .filter(([browser, count]) => count > 0)
                    .sort(([, countA], [, countB]) => countB - countA)
                    .slice(0, 6)
                    .map(([browser, count]) => (
                      <div key={browser} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-medium capitalize">{browser}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold">{count}</span>
                          <span className="text-sm text-muted-foreground ml-2">
                            {totalDeviceCount > 0 
                              ? `${((count / totalDeviceCount) * 100).toFixed(1)}%`
                              : '0%'
                            }
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Geography Tab */}
        <TabsContent value="geography" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-500" />
                Geographic Distribution
              </CardTitle>
              <CardDescription>
                Click locations around the world
              </CardDescription>
            </CardHeader>
            <CardContent>
              {countries.length > 0 ? (
                <div className="space-y-4">
                  {countries.map((country, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/10">
                          <Globe className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{country.country || 'Unknown'}</p>
                          <p className="text-sm text-muted-foreground">{country.code || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{country.visits || country.clicks || 0}</p>
                        <p className="text-sm text-muted-foreground">
                          {isPageAnalytics
                            ? `${((country.visits || 0) / (analyticsData.summary.totalVisits || 1) * 100).toFixed(1)}%`
                            : `${((country.clicks || 0) / (analyticsData.summary.totalClicks || 1) * 100).toFixed(1)}%`
                          }
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Geographic Data</h3>
                  <p className="text-muted-foreground mb-4">
                    Geographic data will appear when visits are tracked from different locations
                  </p>
                  <Button onClick={openInNewTab}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Your Content
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Recent Tab */}
        <TabsContent value="recent" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-500" />
                {isDashboardAnalytics ? 'Recent Activity' : 'Recent Visits'}
              </CardTitle>
              <CardDescription>
                {isDashboardAnalytics 
                  ? 'Latest clicks and visits across your content'
                  : 'Latest activity on this content'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recentActivity && recentActivity.length > 0 ? (
                <div className="space-y-3">
                  {recentActivity.slice(0, 10).map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "p-2 rounded-full",
                          activity.isUnique ? "bg-green-500/10 text-green-700" : "bg-blue-500/10 text-blue-700"
                        )}>
                          {activity.isUnique ? (
                            <Users className="w-4 h-4" />
                          ) : (
                            <MousePointerClick className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">
                            {activity.country || 'Unknown'} • {activity.device || 'Unknown device'}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="capitalize">{activity.browser || 'Unknown'}</span>
                            <span>•</span>
                            <span>{formatDistanceToNow(new Date(activity.time || activity.timestamp || Date.now()), { addSuffix: true })}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={activity.isUnique ? "default" : "outline"}>
                        {activity.isUnique ? 'Unique' : 'Returning'}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Recent Activity</h3>
                  <p className="text-muted-foreground mb-4">
                    Recent activity will appear here once users start interacting
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button onClick={openInNewTab}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Test Your Content
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/dashboard">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Dashboard
                      </Link>
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;