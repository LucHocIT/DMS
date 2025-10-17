import React, { useState } from 'react';
import Modal from '../Modal';
import { MonitorStaffSummary } from '../../types';
import StatusChip from '../StatusChip';
import RouteMapModal from './RouteMapModal';

interface StaffDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: MonitorStaffSummary | null;
}

const StaffDetailModal: React.FC<StaffDetailModalProps> = ({ isOpen, onClose, staff }) => {
    const [isRouteMapOpen, setIsRouteMapOpen] = useState(false);

    if (!staff) return null;

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết nhân viên: ${staff.name}`} size="lg">
                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-light-gray rounded-lg">
                        <img src={staff.avatar} alt={staff.name} className="w-16 h-16 rounded-full" />
                        <div>
                            <p className="font-bold text-lg text-navy-blue">{staff.name}</p>
                            <p className="text-sm text-gray-600">Khu vực: {staff.area}</p>
                            <StatusChip status={staff.status} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">Check-in</p>
                            <p className="font-semibold text-lg">{staff.checkIn || 'N/A'}</p>
                        </div>
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">Check-out</p>
                            <p className="font-semibold text-lg">{staff.checkOut || 'N/A'}</p>
                        </div>
                    </div>

                     <div>
                        <h4 className="font-semibold text-gray-700">Tuyến hôm nay</h4>
                        <div className="flex justify-between items-center p-3 bg-light-gray rounded-lg mt-1">
                            <p>{staff.route}</p>
                            <button onClick={() => setIsRouteMapOpen(true)} className="text-sm font-semibold text-aqua-blue hover:underline">Xem bản đồ</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">Viếng thăm</p>
                            <p className="font-semibold text-lg">{staff.customersVisited}/{staff.totalCustomers}</p>
                        </div>
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">KPI Đạt %</p>
                            <p className="font-semibold text-lg">{staff.kpiPercentage}%</p>
                        </div>
                    </div>
                </div>
            </Modal>
            <RouteMapModal isOpen={isRouteMapOpen} onClose={() => setIsRouteMapOpen(false)} routeName={staff.route} />
        </>
    );
};

export default StaffDetailModal;