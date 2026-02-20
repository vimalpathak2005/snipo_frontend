import React from 'react';
import { Smartphone, Monitor, Tablet, Cpu } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DeviceStatsProps {
  data: {
    mobile: number;
    desktop: number;
    tablet: number;
    other: number;
  };
}

const DeviceStats: React.FC<DeviceStatsProps> = ({ data }) => {
  const chartData = [
    { name: 'Mobile', value: data.mobile, color: '#3b82f6', icon: Smartphone },
    { name: 'Desktop', value: data.desktop, color: '#10b981', icon: Monitor },
    { name: 'Tablet', value: data.tablet, color: '#8b5cf6', icon: Tablet },
    { name: 'Other', value: data.other, color: '#f59e0b', icon: Cpu },
  ].filter(item => item.value > 0);

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const percentage = total > 0 ? ((data.value / total) * 100).toFixed(1) : '0';
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <div className="flex items-center space-x-2">
            <data.icon size={16} color={data.color} />
            <span className="font-semibold text-gray-900">{data.name}</span>
          </div>
          <p className="text-sm text-gray-700">
            {data.value} clicks ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Devices</h3>
      <div className="flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="lg:w-1/2 mt-6 lg:mt-0 lg:pl-6 space-y-4">
          {chartData.map((item) => {
            const Icon = item.icon;
            const percentage = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0';
            return (
              <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${item.color}20` }}>
                    <Icon size={20} color={item.color} />
                  </div>
                  <span className="font-medium text-gray-900">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-900">{item.value}</div>
                  <div className="text-sm text-gray-500">{percentage}%</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DeviceStats;