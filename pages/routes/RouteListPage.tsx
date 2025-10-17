import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusChip from '../../components/StatusChip';
import { MOCK_ROUTES } from '../../constants';
import { SalesRoute } from '../../types';
import RouteDetailModal from '../../components/modals/RouteDetailModal';
import AdvancedRouteFilterModal from '../../components/modals/AdvancedRouteFilterModal';

const RouteListPage: React.FC = () => {
    const navigate = useNavigate();
    const [routes, setRoutes] = useState<SalesRoute[]>(MOCK_ROUTES);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [selectedRoute, setSelectedRoute] = useState<SalesRoute | null>(null);

    const handleViewDetails = (route: SalesRoute) => {
        setSelectedRoute(route);
        setIsDetailModalOpen(true);
    };

    const toggleLockRoute = (routeId: string) => {
        setRoutes(routes.map(r => r.id === routeId ? { ...r, status: r.status === 'Active' ? 'Locked' : 'Active' } : r));
    };

    return (
        <>
        <Card title="Danh sách tuyến bán hàng" actions={
            <div className="flex items-center gap-2">
                <button onClick={() => setIsFilterModalOpen(true)} className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                    Bộ lọc
                </button>
                <Link to="/routes/new">
                    <button className="px-3 py-1.5 text-sm bg-navy-blue text-white rounded-md hover:bg-navy-blue/90">
                        Tạo tuyến mới
                    </button>
                </Link>
            </div>
        }>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-light-gray">
                        <tr>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Mã Tuyến</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Tên Tuyến</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Nhân viên</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Ngày viếng thăm</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Số KH</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Trạng thái</th>
                            <th className="text-center py-3 px-4 font-semibold text-sm">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {routes.map(route => (
                            <tr key={route.id} className="border-b hover:bg-light-gray">
                                <td className="py-3 px-4">{route.id}</td>
                                <td className="py-3 px-4">{route.name}</td>
                                <td className="py-3 px-4">{route.staffAssigned}</td>
                                <td className="py-3 px-4">{route.visitDay}</td>
                                <td className="py-3 px-4">{route.totalCustomers}</td>
                                <td className="py-3 px-4"><StatusChip status={route.status} /></td>
                                <td className="py-3 px-4 text-center">
                                    <div className="flex item-center justify-center gap-2">
                                        <button onClick={() => handleViewDetails(route)} className="p-1.5 hover:bg-gray-200 rounded-full">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                        </button>
                                        <button onClick={() => navigate(`/routes/${route.id}/edit`)} className="p-1.5 hover:bg-gray-200 rounded-full">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                                        </button>
                                         <button onClick={() => toggleLockRoute(route.id)} className="p-1.5 hover:bg-gray-200 rounded-full">
                                            {route.status === 'Active' ? 
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                                : <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>
                                            }
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
         <RouteDetailModal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} route={selectedRoute} />
         <AdvancedRouteFilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
        </>
    );
};

export default RouteListPage;