import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface ClickChartProps {
  data: Array<{ hour: number; count: number }>;
  title?: string;
}

const ClickChart: React.FC<ClickChartProps> = ({ data, title = 'Clicks per Hour' }) => {
  const formattedData = data.map(item => ({
    ...item,
    time: `${item.hour}:00`,
  }));

  // Calculate max for better visualization
  const maxClicks = Math.max(...data.map(d => d.count), 10);

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              domain={[0, maxClicks]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
              formatter={(value) => [`${value} clicks`, 'Clicks']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {formattedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.count > 0 ? '#3b82f6' : '#d1d5db'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ClickChart;