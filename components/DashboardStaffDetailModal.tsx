import React from 'react';
import Modal from './Modal';
// FIX: Import StaffMember type to correctly map data for the MapPlaceholder component.
import { DashboardStaffActivity, StaffMember } from '../types';
import MapPlaceholder from './MapPlaceholder';
import StatusChip from './StatusChip';

interface StaffDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    staff: DashboardStaffActivity | null;
}

const DashboardStaffDetailModal: React.FC<StaffDetailModalProps> = ({ isOpen, onClose, staff }) => {
    if (!staff) return null;

    // FIX: Convert DashboardStaffActivity to StaffMember to match the prop type required by MapPlaceholder.
    const staffForMap: StaffMember = {
        id: staff.id,
        name: staff.name,
        avatar: staff.avatar,
        status: staff.status,
        location: staff.area,
        lastSeen: staff.checkIn ? `Checked in at ${staff.checkIn}` : 'Not checked in',
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết nhân viên: ${staff.name}`} size="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <img src={staff.avatar} alt={staff.name} className="w-20 h-20 rounded-full" />
                        <div>
                            <h3 className="text-xl font-bold text-navy-blue">{staff.name}</h3>
                            <p className="text-gray-600">{staff.area}</p>
                            <StatusChip status={staff.status} />
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold text-gray-700">Tuyến hôm nay</h4>
                        <p className="p-3 bg-light-gray rounded-lg mt-1">{staff.route}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">Check-in</p>
                            <p className="font-semibold text-lg">{staff.checkIn || 'N/A'}</p>
                        </div>
                        <div className="p-3 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">KPI Đạt %</p>
                            <p className="font-semibold text-lg">{staff.kpi}%</p>
                        </div>
                    </div>
                </div>
                <div>
                     <h4 className="font-semibold text-gray-700 mb-2">Vị trí hiện tại</h4>
                     <div className="h-64 w-full rounded-lg overflow-hidden">
                        <MapPlaceholder staffMembers={[staffForMap]} />
                    </div>
                </div>
            </div>
             <div className="flex justify-end pt-6 gap-3">
                <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                    Đóng
                </button>
                 <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                    Xem bản đồ tuyến
                </button>
            </div>
        </Modal>
    );
};

export default DashboardStaffDetailModal;
