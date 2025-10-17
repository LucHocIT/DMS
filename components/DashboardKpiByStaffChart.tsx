import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { DashboardStaffActivity } from '../types';

interface KpiByStaffChartProps {
    data: DashboardStaffActivity[];
}

const DashboardKpiByStaffChart: React.FC<KpiByStaffChartProps> = ({ data }) => {
    const chartData = data.filter(s => s.checkIn).sort((a,b) => b.kpi - a.kpi);

    return (
        <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" domain={[0, 120]} />
                    <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'rgba(244, 246, 248, 0.5)' }}/>
                    <Bar dataKey="kpi" fill="#FF6F00" name="KPI" barSize={20}>
                        <LabelList dataKey="kpi" position="right" formatter={(value: number) => `${value}%`} />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DashboardKpiByStaffChart;
