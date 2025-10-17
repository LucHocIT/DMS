
import React, { useState } from 'react';
import Card from '../../components/Card';
import MapPlaceholder from '../../components/MapPlaceholder';
import StatusChip from '../../components/StatusChip';
import { MOCK_MONITOR_STAFF_SUMMARY } from '../../constants';
// FIX: Import the Status enum to resolve type incompatibility.
import { MonitorStaffSummary, Status } from '../../types';
import StaffDetailModal from '../../components/modals/StaffDetailModal';

const StaffLocationPage: React.FC = () => {
    const [selectedStaff, setSelectedStaff] = useState<MonitorStaffSummary | null>(null);

    // Convert data for map component
    // FIX: Use Status enum members to ensure type safety for the 'status' property.
     const mapStaff = MOCK_MONITOR_STAFF_SUMMARY.map(s => ({
        id: s.id,
        name: s.name,
        lastSeen: s.lastUpdate,
        location: s.area,
        status: s.status === 'Active' ? Status.Active : s.status === 'Idle' ? Status.InProgress : Status.Issue,
        avatar: s.avatar,
    }));

    return (
        <>
            <Card>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <MapPlaceholder staffMembers={mapStaff} />
                    </div>
                    <div className="lg:col-span-1">
                        <div className="flex justify-between items-center mb-4">
                             <h3 className="font-semibold text-navy-blue">Danh sách nhân viên</h3>
                             <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                                <option>Trạng thái: Tất cả</option>
                                <option>Active</option>
                                <option>Idle</option>
                                <option>Not Checked-in</option>
                            </select>
                        </div>
                        <div className="space-y-3 max-h-[70vh] overflow-y-auto">
                            {MOCK_MONITOR_STAFF_SUMMARY.map(staff => (
                                <div key={staff.id} onClick={() => setSelectedStaff(staff)} className="bg-white p-3 rounded-lg flex items-center gap-3 border hover:border-navy-blue cursor-pointer">
                                    <img src={staff.avatar} alt={staff.name} className="w-10 h-10 rounded-full"/>
                                    <div className="flex-1">
                                        <p className="font-semibold text-sm">{staff.name}</p>
                                        <p className="text-xs text-gray-500">Cập nhật: {staff.lastUpdate}</p>
                                    </div>
                                    <StatusChip status={staff.status} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>
            <StaffDetailModal isOpen={!!selectedStaff} onClose={() => setSelectedStaff(null)} staff={selectedStaff} />
        </>
    );
};

export default StaffLocationPage;
