import { ShortenedLink, LinkStats } from '@/types/link';

export const mockLinks: ShortenedLink[] = [
  {
    id: '1',
    originalUrl: 'https://www.example.com/very-long-url-that-needs-to-be-shortened/article/2024/best-practices',
    shortCode: 'abc123',
    shortUrl: 'https://snip.ly/abc123',
    alias: 'best-practices',
    createdAt: new Date('2024-01-15'),
    isActive: true,
    clicks: 1247,
    qrScans: 89,
  },
  {
    id: '2',
    originalUrl: 'https://github.com/user/repository/tree/main/src/components',
    shortCode: 'xyz789',
    shortUrl: 'https://snip.ly/xyz789',
    createdAt: new Date('2024-01-20'),
    isActive: true,
    clicks: 856,
    qrScans: 45,
  },
  {
    id: '3',
    originalUrl: 'https://docs.company.com/api/v2/authentication/oauth2/flow',
    shortCode: 'def456',
    shortUrl: 'https://snip.ly/def456',
    alias: 'api-docs',
    createdAt: new Date('2024-01-22'),
    expiresAt: new Date('2024-06-22'),
    isActive: true,
    clicks: 2134,
    qrScans: 156,
  },
  {
    id: '4',
    originalUrl: 'https://shop.example.com/products/seasonal-sale/winter-collection?utm_source=email',
    shortCode: 'ghi012',
    shortUrl: 'https://snip.ly/ghi012',
    alias: 'winter-sale',
    createdAt: new Date('2024-01-25'),
    isActive: false,
    clicks: 4521,
    qrScans: 312,
  },
  {
    id: '5',
    originalUrl: 'https://blog.startup.io/growth-hacking-strategies-for-2024',
    shortCode: 'jkl345',
    shortUrl: 'https://snip.ly/jkl345',
    createdAt: new Date('2024-01-28'),
    isActive: true,
    clicks: 678,
    qrScans: 23,
  },
];

export const mockStats: LinkStats = {
  totalClicks: 9436,
  uniqueVisitors: 7852,
  qrScans: 625,
  directClicks: 8811,
  clicksByDate: [
    { date: '2024-01-01', clicks: 245 },
    { date: '2024-01-02', clicks: 312 },
    { date: '2024-01-03', clicks: 289 },
    { date: '2024-01-04', clicks: 456 },
    { date: '2024-01-05', clicks: 523 },
    { date: '2024-01-06', clicks: 398 },
    { date: '2024-01-07', clicks: 412 },
    { date: '2024-01-08', clicks: 567 },
    { date: '2024-01-09', clicks: 634 },
    { date: '2024-01-10', clicks: 589 },
    { date: '2024-01-11', clicks: 712 },
    { date: '2024-01-12', clicks: 823 },
    { date: '2024-01-13', clicks: 745 },
    { date: '2024-01-14', clicks: 678 },
  ],
  clicksByCountry: [
    { country: 'United States', clicks: 3245 },
    { country: 'United Kingdom', clicks: 1523 },
    { country: 'Germany', clicks: 1102 },
    { country: 'Canada', clicks: 967 },
    { country: 'France', clicks: 845 },
    { country: 'Australia', clicks: 623 },
    { country: 'Others', clicks: 1131 },
  ],
  clicksByDevice: [
    { device: 'Desktop', clicks: 5234 },
    { device: 'Mobile', clicks: 3567 },
    { device: 'Tablet', clicks: 635 },
  ],
  clicksByBrowser: [
    { browser: 'Chrome', clicks: 4523 },
    { browser: 'Safari', clicks: 2345 },
    { browser: 'Firefox', clicks: 1234 },
    { browser: 'Edge', clicks: 856 },
    { browser: 'Others', clicks: 478 },
  ],
  clicksByReferrer: [
    { referrer: 'Direct', clicks: 3456 },
    { referrer: 'Twitter', clicks: 2134 },
    { referrer: 'LinkedIn', clicks: 1567 },
    { referrer: 'Facebook', clicks: 1234 },
    { referrer: 'Google', clicks: 678 },
    { referrer: 'Others', clicks: 367 },
  ],
};

export const generateMockClicksOverTime = (days: number) => {
  const data = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      clicks: Math.floor(Math.random() * 500) + 100,
      qrScans: Math.floor(Math.random() * 50) + 10,
    });
  }
  
  return data;
};
