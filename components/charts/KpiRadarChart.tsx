import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

interface KpiRadarChartProps {
    data: { label: string; value: number }[];
}

const KpiRadarChart: React.FC<KpiRadarChartProps> = ({ data }) => {
    const chartData = data.map(item => ({
        subject: item.label,
        A: item.value,
        fullMark: 120, // Setting a max value for the axis
    }));
    
    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 120]} />
                    <Radar name="Performance" dataKey="A" stroke="#004E92" fill="#004E92" fillOpacity={0.6} />
                    <Legend />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default KpiRadarChart;
