
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_COVERAGE_DATA } from '../../constants';

const COLORS = ['#00AEEF', '#F4F6F8'];

const CoveragePieChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={MOCK_COVERAGE_DATA}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
            // FIX: Cast `percent` to number to resolve arithmetic operation type error.
            label={({ name, percent }) => `${name} ${((percent as number) * 100).toFixed(0)}%`}
          >
            {MOCK_COVERAGE_DATA.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CoveragePieChart;
