// Analytics Types
export interface ClickLocation {
  country: string;
  city: string;
  count: number;
  lastClicked: string;
}

export interface DeviceStats {
  mobile: number;
  desktop: number;
  tablet: number;
  other: number;
}

export interface BrowserStats {
  chrome: number;
  firefox: number;
  safari: number;
  edge: number;
  other: number;
}

export interface Referrer {
  domain: string;
  count: number;
  lastReferred: string;
}

export interface AnalyticsData {
  totalClicks: number;
  uniqueClicks: number;
  lastClicked: string;
  clickRate: string;
  realtime: {
    pendingClicks: number;
    lastHour: Array<{ hour: number; count: number }>;
  };
  clickLocations: ClickLocation[];
  devices: DeviceStats;
  browsers: BrowserStats;
  referrers: Referrer[];
  cacheStats: {
    redisAvailable: boolean;
    redisClicks: number;
    databaseClicks: number;
  };
}

export interface UrlAnalyticsResponse {
  url: {
    id: string;
    originalUrl: string;
    shortUrl: string;
    shortCode: string;
    title: string;
    tags: string[];
    createdAt: string;
    expiresAt: string | null;
    isActive: boolean;
    isCustom: boolean;
  };
  analytics: AnalyticsData;
}

export interface DashboardStats {
  summary: {
    totalUrls: number;
    totalClicks: number;
    activeUrls: number;
    todayClicks: number;
  };
  topUrls: Array<{
    shortCode: string;
    title: string;
    clicks: number;
    createdAt: string;
  }>;
  recentActivity: Array<{
    shortCode: string;
    title: string;
    clicks: number;
    lastClicked: string;
  }>;
  topCountries: Array<{
    country: string;
    count: number;
  }>;
  performance: {
    cacheEnabled: boolean;
    cacheHitRate: string;
  };
}

export interface UserUrlsResponse {
  urls: Array<{
    id: string;
    originalUrl: string;
    shortUrl: string;
    shortCode: string;
    title: string;
    tags: string[];
    createdAt: string;
    expiresAt: string | null;
    isActive: boolean;
    clicks: number;
    lastClicked: string | null;
  }>;
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  summary: {
    totalUrls: number;
    totalClicks: number;
    activeUrls: number;
  };
}