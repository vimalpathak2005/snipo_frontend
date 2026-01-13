export interface ShortenedLink {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  alias?: string;
  createdAt: Date;
  expiresAt?: Date;
  isActive: boolean;
  clicks: number;
  qrScans: number;
  userId?: string;
}

export interface ClickAnalytics {
  id: string;
  linkId: string;
  timestamp: Date;
  country?: string;
  city?: string;
  device: 'mobile' | 'desktop' | 'tablet';
  browser?: string;
  os?: string;
  referrer?: string;
  isQrScan: boolean;
}

export interface LinkStats {
  totalClicks: number;
  uniqueVisitors: number;
  qrScans: number;
  directClicks: number;
  clicksByDate: { date: string; clicks: number }[];
  clicksByCountry: { country: string; clicks: number }[];
  clicksByDevice: { device: string; clicks: number }[];
  clicksByBrowser: { browser: string; clicks: number }[];
  clicksByReferrer: { referrer: string; clicks: number }[];
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  linksCount: number;
  totalClicks: number;
}
