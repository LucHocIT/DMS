import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/Card';
import { MOCK_SALES_REPORT_DATA, MOCK_SALES_DATA } from '../../constants';
import ChartDetailModal from '../../components/modals/ChartDetailModal';
import AdvancedFilterModal from '../../components/modals/AdvancedFilterModal';

const SalesReportPage: React.FC = () => {
    const [showChart, setShowChart] = useState(true);
    const [isChartModalOpen, setIsChartModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    return (
        <>
            <div className="space-y-6">
                <Card title="Báo cáo doanh số" actions={
                    <div className="flex items-center gap-2">
                        <button onClick={() => setIsFilterModalOpen(true)} className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">Bộ lọc nâng cao</button>
                        <button onClick={() => setShowChart(!showChart)} className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                            {showChart ? 'Ẩn biểu đồ' : 'Hiện biểu đồ'}
                        </button>
                         <button className="px-3 py-1.5 text-sm bg-navy-blue text-white rounded-md hover:bg-navy-blue/90">Xuất Excel</button>
                    </div>
                }>
                    {showChart && (
                         <div className="mb-8 p-4 border border-dashed rounded-lg cursor-pointer hover:border-navy-blue" onClick={() => setIsChartModalOpen(true)}>
                            <h4 className="font-semibold text-navy-blue mb-2">Tổng quan doanh thu</h4>
                            <div style={{ width: '100%', height: 300 }}>
                               <ResponsiveContainer>
                                    <LineChart data={MOCK_SALES_DATA}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="sales" stroke="#004E92" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                     <div className="overflow-x-auto">
                        <table className="min-w-full bg-white">
                            <thead className="bg-light-gray">
                                <tr>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Nhân viên</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Đơn hàng</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Doanh thu (VND)</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Sản lượng</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">GTĐH Trung bình (VND)</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-700">
                                {MOCK_SALES_REPORT_DATA.map(row => (
                                     <tr key={row.id} className="border-b border-gray-200 hover:bg-light-gray">
                                        <td className="py-3 px-4">{row.staff}</td>
                                        <td className="py-3 px-4">{row.orders}</td>
                                        <td className="py-3 px-4">{row.revenue.toLocaleString()}</td>
                                        <td className="py-3 px-4">{row.quantity.toLocaleString()}</td>
                                        <td className="py-3 px-4">{Math.round(row.avgOrderValue).toLocaleString()}</td>
                                     </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
            <ChartDetailModal isOpen={isChartModalOpen} onClose={() => setIsChartModalOpen(false)} title="Chi tiết biểu đồ doanh thu" />
            <AdvancedFilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
        </>
    );
};

export default SalesReportPage;
