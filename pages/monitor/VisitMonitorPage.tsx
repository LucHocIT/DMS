import React, { useState, useMemo } from 'react';
import Card from '../../components/Card';
import { MOCK_MONITOR_VISITS } from '../../constants';
import { MonitorVisit } from '../../types';
import VisitDetailModal from '../../components/modals/VisitDetailModal';

const ITEMS_PER_PAGE = 10;

const VisitMonitorPage: React.FC = () => {
    const [visits, setVisits] = useState(MOCK_MONITOR_VISITS);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedVisit, setSelectedVisit] = useState<MonitorVisit | null>(null);

    const paginatedVisits = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return visits.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [visits, currentPage]);
    
    const totalPages = Math.ceil(visits.length / ITEMS_PER_PAGE);

    return (
        <>
            <Card title="Lịch sử viếng thăm trong ngày" actions={
                <div className="flex items-center gap-2">
                    <input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="rounded-md border-gray-300 shadow-sm sm:text-sm"/>
                    <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                        <option>Nhân viên: Tất cả</option>
                    </select>
                </div>
            }>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Nhân viên</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Khách hàng</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Check-in</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Check-out</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Đơn hàng</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Trong tuyến</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedVisits.map(visit => (
                                <tr key={visit.id} className="border-b hover:bg-light-gray cursor-pointer" onClick={() => setSelectedVisit(visit)}>
                                    <td className="p-3">{visit.staffName}</td>
                                    <td className="p-3 font-medium text-navy-blue">{visit.customerName}</td>
                                    <td className="p-3 text-center">{visit.checkInTime}</td>
                                    <td className="p-3 text-center">{visit.checkOutTime}</td>
                                    <td className="p-3 text-center">{visit.hasOrder ? '✅' : '❌'}</td>
                                    <td className="p-3 text-center">{visit.isOnRoute ? '✅' : '❌'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {totalPages > 1 && (
                    <div className="flex justify-between items-center pt-4">
                        <span className="text-sm text-gray-700">Trang {currentPage} / {totalPages}</span>
                        <div className="flex gap-2">
                            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Trước</button>
                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Sau</button>
                        </div>
                    </div>
                )}
            </Card>
            <VisitDetailModal isOpen={!!selectedVisit} onClose={() => setSelectedVisit(null)} visit={selectedVisit} />
        </>
    );
};

export default VisitMonitorPage;