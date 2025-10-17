import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/Card';
import { MOCK_KPI_SUMMARY_DATA } from '../../constants';
import KpiDetailModal from '../../components/modals/KpiDetailModal';
import { KpiSummaryData } from '../../types';

const KpiSummaryPage: React.FC = () => {
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedStaff, setSelectedStaff] = useState<KpiSummaryData | null>(null);

    const handleRowClick = (staffData: KpiSummaryData) => {
        setSelectedStaff(staffData);
        setIsDetailModalOpen(true);
    };

    const getStatusColor = (percentage: number) => {
        if (percentage >= 100) return 'text-status-green';
        if (percentage >= 80) return 'text-status-yellow';
        return 'text-status-red';
    };

    const chartData = MOCK_KPI_SUMMARY_DATA.map(staff => ({
        name: staff.staff.name,
        achievement: parseFloat(((staff.revenue / staff.target) * 100).toFixed(1)),
    }));

    return (
        <>
            <div className="space-y-6">
                <Card title="Tổng hợp KPI nhân viên" actions={
                    <div className="flex items-center gap-2">
                         <select className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm">
                            <option>Tháng này</option>
                            <option>Tháng trước</option>
                         </select>
                         <button className="px-3 py-1.5 text-sm bg-navy-blue text-white rounded-md hover:bg-navy-blue/90">Xuất Excel</button>
                    </div>
                }>
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white">
                            <thead className="bg-light-gray">
                                <tr>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Nhân viên</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Doanh số</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">KH mới</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Đơn hàng</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Viếng thăm</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">% Đạt chỉ tiêu</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-700">
                                {MOCK_KPI_SUMMARY_DATA.map(data => {
                                    const percentage = (data.revenue / data.target) * 100;
                                    return (
                                        <tr key={data.id} className="border-b border-gray-200 hover:bg-light-gray cursor-pointer" onClick={() => handleRowClick(data)}>
                                            <td className="py-3 px-4 flex items-center gap-3">
                                                <img src={data.staff.avatar} alt={data.staff.name} className="w-8 h-8 rounded-full" />
                                                {data.staff.name}
                                            </td>
                                            <td className="py-3 px-4">{(data.revenue).toLocaleString()}</td>
                                            <td className="py-3 px-4">{data.newCustomers}</td>
                                            <td className="py-3 px-4">{data.orders}</td>
                                            <td className="py-3 px-4">{data.visits}</td>
                                            <td className={`py-3 px-4 font-bold ${getStatusColor(percentage)}`}>{percentage.toFixed(1)}%</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </Card>

                <Card title="Biểu đồ hiệu suất đạt chỉ tiêu">
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="achievement" fill="#00AEEF" name="% Đạt chỉ tiêu" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>
            <KpiDetailModal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} data={selectedStaff} />
        </>
    );
};

export default KpiSummaryPage;
