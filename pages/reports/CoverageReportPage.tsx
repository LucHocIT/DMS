
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/Card';
import { MOCK_COVERAGE_REPORT_DATA } from '../../constants';

const CoverageReportPage: React.FC = () => {

    const totalVisited = MOCK_COVERAGE_REPORT_DATA.reduce((sum, item) => sum + item.customersVisited, 0);
    const totalWithOrders = MOCK_COVERAGE_REPORT_DATA.reduce((sum, item) => sum + item.withOrders, 0);

    const coverageData = [
        { name: 'Có đơn hàng', value: totalWithOrders },
        { name: 'Không có đơn hàng', value: totalVisited - totalWithOrders },
    ];
    
    const COLORS = ['#00AEEF', '#F4F6F8'];

    return (
        <div className="space-y-6">
            <Card title="Báo cáo độ phủ" actions={
                <div className="flex items-center gap-2">
                    <select className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm">
                        <option>Khu vực: Tất cả</option>
                    </select>
                     <button className="px-3 py-1.5 text-sm bg-navy-blue text-white rounded-md hover:bg-navy-blue/90">Xuất báo cáo</button>
                </div>
            }>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="p-4 bg-light-gray rounded-lg text-center">
                        <h4 className="text-sm font-medium text-gray-500">Tỷ lệ Viếng thăm</h4>
                        <p className="text-2xl font-bold text-navy-blue mt-1">85%</p>
                    </div>
                     <div className="p-4 bg-light-gray rounded-lg text-center">
                        <h4 className="text-sm font-medium text-gray-500">Độ phủ hiệu quả</h4>
                        <p className="text-2xl font-bold text-navy-blue mt-1">{((totalWithOrders / totalVisited) * 100).toFixed(1)}%</p>
                    </div>
                     <div className="p-4 bg-light-gray rounded-lg text-center">
                        <h4 className="text-sm font-medium text-gray-500">Tuân thủ trưng bày</h4>
                        <p className="text-2xl font-bold text-navy-blue mt-1">92%</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                         <h4 className="font-semibold text-navy-blue text-center mb-2">Tỷ lệ viếng thăm có đơn hàng</h4>
                         <div style={{ width: '100%', height: 300 }}>
                           <ResponsiveContainer>
                                <PieChart>
                                <Pie
                                    data={coverageData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                    nameKey="name"
                                    // FIX: Cast `percent` to number to resolve arithmetic operation type error.
                                    label={({ name, percent }) => `${((percent as number) * 100).toFixed(0)}%`}
                                >
                                    {coverageData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                     <div className="overflow-x-auto">
                        <h4 className="font-semibold text-navy-blue mb-2">Chi tiết theo nhân viên</h4>
                        <table className="min-w-full bg-white">
                            <thead className="bg-light-gray">
                                <tr>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Nhân viên</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Viếng thăm</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Có đơn</th>
                                    <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">% Thành công</th>
                                </tr>
                            </thead>
                            <tbody>
                                {MOCK_COVERAGE_REPORT_DATA.map(row => (
                                    <tr key={row.id} className="border-b">
                                        <td className="py-2 px-4">{row.staff}</td>
                                        <td className="py-2 px-4">{row.customersVisited}</td>
                                        <td className="py-2 px-4">{row.withOrders}</td>
                                        <td className="py-2 px-4 font-semibold">{((row.withOrders / row.customersVisited) * 100).toFixed(1)}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default CoverageReportPage;
