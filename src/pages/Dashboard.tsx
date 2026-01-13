import { Link2, BarChart3, QrCode, MousePointer, Users, TrendingUp } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/analytics/StatCard';
import { ClicksChart, DeviceChart, ReferrerChart } from '@/components/analytics/Charts';
import { UrlShortenerForm } from '@/components/url/UrlShortenerForm';
import { LinkCard } from '@/components/links/LinkCard';
import { useLinks } from '@/hooks/useLinks';
import { mockStats, generateMockClicksOverTime } from '@/lib/mockData';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { links, toggleLinkStatus, deleteLink } = useLinks();
  const clicksData = generateMockClicksOverTime(14);
  const recentLinks = links.slice(0, 3);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's an overview of your link performance.
          </p>
        </div>

        {/* Quick Shortener */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border bg-card p-6"
        >
          <h2 className="text-lg font-semibold mb-4">Quick Shorten</h2>
          <UrlShortenerForm variant="compact" />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Clicks"
            value={mockStats.totalClicks}
            change="+12.5% from last week"
            changeType="positive"
            icon={MousePointer}
            iconColor="bg-primary/10 text-primary"
          />
          <StatCard
            title="Unique Visitors"
            value={mockStats.uniqueVisitors}
            change="+8.2% from last week"
            changeType="positive"
            icon={Users}
            iconColor="bg-success/10 text-success"
          />
          <StatCard
            title="QR Scans"
            value={mockStats.qrScans}
            change="+15.3% from last week"
            changeType="positive"
            icon={QrCode}
            iconColor="bg-warning/10 text-warning"
          />
          <StatCard
            title="Active Links"
            value={links.filter(l => l.isActive).length}
            change={`${links.length} total`}
            changeType="neutral"
            icon={Link2}
            iconColor="bg-accent/10 text-accent"
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ClicksChart data={clicksData} />
          </div>
          <DeviceChart data={mockStats.clicksByDevice} />
        </div>

        {/* Recent Links & Traffic Sources */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border bg-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Links</h3>
              <a href="/dashboard/links" className="text-sm text-primary hover:underline">
                View all
              </a>
            </div>
            <div className="space-y-3">
              {recentLinks.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  onToggleStatus={toggleLinkStatus}
                  onDelete={deleteLink}
                />
              ))}
            </div>
          </motion.div>

          {/* Traffic Sources */}
          <ReferrerChart data={mockStats.clicksByReferrer} />
        </div>
      </div>
    </DashboardLayout>
  );
}
