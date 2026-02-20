import React from 'react';
import { Link, MousePointer, Users, TrendingUp, Globe, Activity } from 'lucide-react';
import AnalyticsCard from './AnalyticsCard';
import type { DashboardStats } from '../../types';

interface DashboardStatsProps {
  stats: DashboardStats;
}

const DashboardStatsComponent: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your links.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AnalyticsCard
          title="Total URLs"
          value={stats.summary.totalUrls}
          icon={<Link size={24} />}
          color="blue"
          description="All created links"
        />
        <AnalyticsCard
          title="Total Clicks"
          value={stats.summary.totalClicks}
          icon={<MousePointer size={24} />}
          color="green"
          description="Across all links"
        />
        <AnalyticsCard
          title="Active URLs"
          value={stats.summary.activeUrls}
          icon={<Activity size={24} />}
          color="purple"
          description="Currently active"
        />
        <AnalyticsCard
          title="Today's Clicks"
          value={stats.summary.todayClicks}
          icon={<TrendingUp size={24} />}
          color="orange"
          description="Last 24 hours"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Performing URLs */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Top Performing URLs</h3>
              <p className="text-sm text-gray-500">Most clicked links</p>
            </div>
            <TrendingUp className="text-gray-400" size={20} />
          </div>
          <div className="space-y-4">
            {stats.topUrls.map((url, index) => (
              <div key={url.shortCode} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-lg font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{url.title || 'Untitled Link'}</p>
                    <p className="text-sm text-gray-500">{url.shortCode}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{url.clicks}</div>
                  <div className="text-xs text-gray-500">clicks</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Countries */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Top Locations</h3>
              <p className="text-sm text-gray-500">Geographic distribution</p>
            </div>
            <Globe className="text-gray-400" size={20} />
          </div>
          <div className="space-y-4">
            {stats.topCountries.slice(0, 5).map((country, index) => (
              <div key={country.country} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-900">{country.country}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{
                        width: `${(country.count / Math.max(...stats.topCountries.map(c => c.count))) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="font-bold text-gray-900">{country.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 text-left text-sm font-medium text-gray-500">URL</th>
                <th className="py-3 text-left text-sm font-medium text-gray-500">Clicks</th>
                <th className="py-3 text-left text-sm font-medium text-gray-500">Last Click</th>
                <th className="py-3 text-left text-sm font-medium text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentActivity.map((activity) => (
                <tr key={activity.shortCode} className="border-b border-gray-100 last:border-0">
                  <td className="py-4">
                    <div>
                      <p className="font-medium text-gray-900">{activity.title || 'Untitled Link'}</p>
                      <p className="text-sm text-gray-500">{activity.shortCode}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {activity.clicks} clicks
                    </span>
                  </td>
                  <td className="py-4">
                    {new Date(activity.lastClicked).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardStatsComponent;