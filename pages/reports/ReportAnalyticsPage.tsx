import React, { useState } from 'react';
import Card from '../../components/Card';
import AdvancedFilterModal from '../../components/modals/AdvancedFilterModal';
import SalesBarChart from '../../components/charts/SalesBarChart';
import { MOCK_SALES_REPORT_DATA } from '../../constants';

const ReportAnalyticsPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('staff');
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

    const renderContent = () => (
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
            <div>
                <h4 className="font-semibold text-navy-blue mb-2">Biểu đồ phân tích</h4>
                <SalesBarChart />
            </div>
            <div className="overflow-x-auto">
                <h4 className="font-semibold text-navy-blue mb-2">Bảng dữ liệu chi tiết</h4>
                <table className="min-w-full bg-white">
                    <thead className="bg-light-gray">
                        <tr>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">{activeTab === 'staff' ? 'Nhân viên' : 'Khu vực'}</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Doanh thu</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">Đơn hàng</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {MOCK_SALES_REPORT_DATA.map(row => (
                             <tr key={row.id} className="border-b border-gray-200 hover:bg-light-gray">
                                <td className="py-3 px-4">{row.staff}</td>
                                <td className="py-3 px-4">{row.revenue.toLocaleString()}</td>
                                <td className="py-3 px-4">{row.orders}</td>
                             </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <>
            <Card>
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <h2 className="text-2xl font-bold text-navy-blue">Phân tích nâng cao</h2>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                        <button onClick={() => setIsFilterModalOpen(true)} className="px-4 py-2 text-sm bg-aqua-blue text-white rounded-lg hover:bg-aqua-blue/90">
                            Bộ lọc nâng cao
                        </button>
                         <button className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                            Xuất báo cáo
                        </button>
                    </div>
                </div>

                <div className="border-b border-gray-200 mt-6">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                         <button
                            onClick={() => setActiveTab('staff')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'staff'
                                ? 'border-navy-blue text-navy-blue'
                                : 'border-transparent text-gray-500 hover:border-gray-300'
                            }`}
                         >
                            Theo Nhân viên
                         </button>
                          <button
                            onClick={() => setActiveTab('region')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'region'
                                ? 'border-navy-blue text-navy-blue'
                                : 'border-transparent text-gray-500 hover:border-gray-300'
                            }`}
                         >
                            Theo Khu vực
                         </button>
                    </nav>
                </div>
                {renderContent()}
            </Card>
            <AdvancedFilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
        </>
    );
};

export default ReportAnalyticsPage;
