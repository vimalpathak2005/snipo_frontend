import React from 'react';
import { Globe } from 'lucide-react';

interface CountryData {
  country: string;
  count: number;
  percentage: number;
}

interface CountryMapProps {
  data: Array<{ country: string; count: number }>;
  maxCountries?: number;
}

const CountryMap: React.FC<CountryMapProps> = ({ data, maxCountries = 5 }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const sortedData = [...data]
    .sort((a, b) => b.count - a.count)
    .slice(0, maxCountries)
    .map(item => ({
      ...item,
      percentage: total > 0 ? (item.count / total) * 100 : 0,
    }));

  const getFlagEmoji = (countryCode: string) => {
    // Simplified flag emoji mapping
    const flags: Record<string, string> = {
      'United States': '🇺🇸',
      'India': '🇮🇳',
      'United Kingdom': '🇬🇧',
      'Germany': '🇩🇪',
      'Canada': '🇨🇦',
      'Australia': '🇦🇺',
      'France': '🇫🇷',
      'Japan': '🇯🇵',
      'Brazil': '🇧🇷',
    };
    return flags[countryCode] || '🌍';
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Top Countries</h3>
        <Globe className="text-gray-400" size={20} />
      </div>
      <div className="space-y-4">
        {sortedData.map((item, index) => (
          <div key={item.country} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xl">{getFlagEmoji(item.country)}</span>
                <span className="font-medium text-gray-900">{item.country}</span>
              </div>
              <span className="font-semibold text-gray-900">{item.count}</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>{item.percentage.toFixed(1)}% of total</span>
              <span>{item.count} clicks</span>
            </div>
          </div>
        ))}
      </div>
      {data.length > maxCountries && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-500 text-center">
            +{data.length - maxCountries} more countries
          </p>
        </div>
      )}
    </div>
  );
};

export default CountryMap;