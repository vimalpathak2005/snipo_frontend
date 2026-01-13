import { useState } from 'react';
import { MousePointer, Users, QrCode, TrendingUp } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/analytics/StatCard';
import { ClicksChart, DeviceChart, CountryChart, ReferrerChart } from '@/components/analytics/Charts';
import { mockStats, generateMockClicksOverTime } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type TimeRange = '7d' | '14d' | '30d' | '90d';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<TimeRange>('14d');
  
  const getDays = (range: TimeRange) => {
    switch (range) {
      case '7d': return 7;
      case '14d': return 14;
      case '30d': return 30;
      case '90d': return 90;
    }
  };

  const clicksData = generateMockClicksOverTime(getDays(timeRange));

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-muted-foreground mt-1">
              Track performance across all your links
            </p>
          </div>
          
          {/* Time Range Selector */}
          <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
            {(['7d', '14d', '30d', '90d'] as TimeRange[]).map((range) => (
              <Button
                key={range}
                variant="ghost"
                size="sm"
                onClick={() => setTimeRange(range)}
                className={cn(
                  'px-4',
                  timeRange === range && 'bg-background shadow-sm'
                )}
              >
                {range}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Clicks"
            value={mockStats.totalClicks}
            change="+12.5% from last period"
            changeType="positive"
            icon={MousePointer}
            iconColor="bg-primary/10 text-primary"
          />
          <StatCard
            title="Unique Visitors"
            value={mockStats.uniqueVisitors}
            change="+8.2% from last period"
            changeType="positive"
            icon={Users}
            iconColor="bg-success/10 text-success"
          />
          <StatCard
            title="QR Scans"
            value={mockStats.qrScans}
            change="+15.3% from last period"
            changeType="positive"
            icon={QrCode}
            iconColor="bg-warning/10 text-warning"
          />
          <StatCard
            title="Avg. CTR"
            value="4.7%"
            change="+0.8% from last period"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-accent/10 text-accent"
          />
        </div>

        {/* Main Chart */}
        <ClicksChart data={clicksData} />

        {/* Secondary Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <CountryChart data={mockStats.clicksByCountry} />
          <DeviceChart data={mockStats.clicksByDevice} />
        </div>

        {/* Traffic Sources */}
        <div className="grid lg:grid-cols-2 gap-6">
          <ReferrerChart data={mockStats.clicksByReferrer} />
          
          {/* Browser Stats */}
          <div className="rounded-xl border bg-card p-6">
            <h3 className="text-lg font-semibold mb-4">Browser Distribution</h3>
            <div className="space-y-4">
              {mockStats.clicksByBrowser.map((item, index) => {
                const total = mockStats.clicksByBrowser.reduce((sum, b) => sum + b.clicks, 0);
                const percentage = (item.clicks / total) * 100;
                
                return (
                  <div key={item.browser} className="flex items-center gap-4">
                    <span className="w-20 text-sm font-medium">{item.browser}</span>
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-16 text-right">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
