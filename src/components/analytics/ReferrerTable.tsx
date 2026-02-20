import React from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';

interface Referrer {
  domain: string;
  count: number;
  lastReferred: string;
}

interface ReferrerTableProps {
  data: Referrer[];
}

const ReferrerTable: React.FC<ReferrerTableProps> = ({ data }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDomainIcon = (domain: string) => {
    if (domain.includes('google')) return '🔍';
    if (domain.includes('facebook')) return '📘';
    if (domain.includes('twitter')) return '🐦';
    if (domain.includes('linkedin')) return '💼';
    if (domain.includes('instagram')) return '📷';
    if (domain.includes('youtube')) return '📺';
    if (domain.includes('github')) return '💻';
    return '🔗';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Top Referrers</h3>
        <p className="text-sm text-gray-500 mt-1">Websites driving traffic to your links</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Domain
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Clicks
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Referred
              </th>
              <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((referrer, index) => (
              <tr key={referrer.domain} className="hover:bg-gray-50">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{getDomainIcon(referrer.domain)}</span>
                    <div>
                      <div className="font-medium text-gray-900">{referrer.domain}</div>
                      <div className="text-sm text-gray-500">
                        #{index + 1} referrer
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <TrendingUp className="text-green-500 mr-2" size={16} />
                    <span className="font-bold text-gray-900">{referrer.count}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-gray-600">{formatDate(referrer.lastReferred)}</span>
                </td>
                <td className="py-4 px-6">
                  <a
                    href={`https://${referrer.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                  >
                    <ExternalLink size={14} className="mr-1.5" />
                    Visit
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">No referrer data available</div>
          <p className="text-gray-500 text-sm">Referral traffic will appear here</p>
        </div>
      )}
    </div>
  );
};

export default ReferrerTable;