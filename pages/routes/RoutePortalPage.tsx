
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import StatusChip from '../../components/StatusChip';
// FIX: Correctly import MOCK_ROUTE_KPIS to resolve the module export error.
import { MOCK_ROUTES, MOCK_ROUTE_KPIS } from '../../constants';
import RouteDetailModal from '../../components/modals/RouteDetailModal';
import { SalesRoute } from '../../types';

const RoutePortalPage: React.FC = () => {
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedRoute, setSelectedRoute] = useState<SalesRoute | null>(null);

    const handleViewDetails = (route: SalesRoute) => {
        setSelectedRoute(route);
        setIsDetailModalOpen(true);
    };

    const recentRoutes = [...MOCK_ROUTES].sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()).slice(0, 10);

    return (
        <>
        <div className="space-y-6">
            <Card>
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <h2 className="text-2xl font-bold text-navy-blue">Quản lý tuyến bán hàng</h2>
                    <div className="flex items-center gap-3 mt-4 md:mt-0">
                        <Link to="/routes/import">
                            <button className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                Import Excel
                            </button>
                        </Link>
                        <Link to="/routes/new">
                            <button className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                Tạo tuyến mới
                            </button>
                        </Link>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_ROUTE_KPIS.map((kpi, index) => (
                    <Card key={index}>
                        <h4 className="text-sm font-medium text-gray-500">{kpi.title}</h4>
                        <p className="text-3xl font-bold text-navy-blue mt-2">{kpi.value}</p>
                    </Card>
                ))}
            </div>
            
            <Card title="Các tuyến cập nhật gần đây">
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Tên tuyến</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Nhân viên</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Trạng thái</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {recentRoutes.map(route => (
                                <tr key={route.id} className="border-b hover:bg-light-gray">
                                    <td className="py-3 px-4">{route.name}</td>
                                    <td className="py-3 px-4">{route.staffAssigned}</td>
                                    <td className="py-3 px-4"><StatusChip status={route.status} /></td>
                                    <td className="py-3 px-4">
                                        <button onClick={() => handleViewDetails(route)} className="text-aqua-blue hover:text-navy-blue font-semibold text-sm">
                                            Xem chi tiết
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <div className="pt-4 text-right">
                    <Link to="/routes/list" className="text-navy-blue font-semibold hover:underline">
                        Xem tất cả tuyến &rarr;
                    </Link>
                </div>
            </Card>
        </div>
        <RouteDetailModal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} route={selectedRoute} />
        </>
    );
};

export default RoutePortalPage;
