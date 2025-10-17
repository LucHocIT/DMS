import React from 'react';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { SparklineData } from '../../types';

interface SparklineChartProps {
    data: SparklineData[];
    color: string;
}

const SparklineChart: React.FC<SparklineChartProps> = ({ data, color }) => {
    return (
        <div style={{ width: '100%', height: 60 }}>
            <ResponsiveContainer>
                <LineChart data={data}>
                    <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '1px solid #ccc', borderRadius: '4px' }}
                        labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SparklineChart;
