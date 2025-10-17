
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import { MOCK_MONITOR_STAFF_SUMMARY } from '../../constants';
import MapPlaceholder from '../../components/MapPlaceholder';
import StatusChip from '../../components/StatusChip';
// FIX: Import the Status enum to resolve type incompatibility.
import { Status } from '../../types';

const MonitorPortalPage: React.FC = () => {
    
    // Convert MonitorStaffSummary for MapPlaceholder which expects StaffMember type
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
        <div className="space-y-6">
            <Card>
                 <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <h2 className="text-2xl font-bold text-navy-blue">Giám sát nhân viên</h2>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                        <input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="rounded-md border-gray-300 shadow-sm sm:text-sm"/>
                        <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                            <option>Khu vực: Tất cả</option>
                        </select>
                         <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                            <option>Nhân viên: Tất cả</option>
                        </select>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="Tổng quan hoạt động trong ngày">
                         <div className="overflow-x-auto">
                            <table className="min-w-full bg-white">
                                <thead className="bg-light-gray">
                                    <tr>
                                        <th className="p-3 text-left text-sm font-semibold text-gray-600">Nhân viên</th>
                                        <th className="p-3 text-left text-sm font-semibold text-gray-600">Tuyến</th>
                                        <th className="p-3 text-center text-sm font-semibold text-gray-600">Viếng thăm</th>
                                        <th className="p-3 text-center text-sm font-semibold text-gray-600">KPI %</th>
                                        <th className="p-3 text-center text-sm font-semibold text-gray-600">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_MONITOR_STAFF_SUMMARY.map(staff => (
                                        <tr key={staff.id} className="border-b hover:bg-light-gray">
                                            <td className="p-3 flex items-center gap-3">
                                                <img src={staff.avatar} alt={staff.name} className="w-8 h-8 rounded-full" />
                                                {staff.name}
                                            </td>
                                            <td className="p-3">{staff.route}</td>
                                            <td className="p-3 text-center">{staff.customersVisited}/{staff.totalCustomers}</td>
                                            <td className="p-3 text-center font-medium">{staff.kpiPercentage}%</td>
                                            <td className="p-3 text-center"><StatusChip status={staff.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
                 <div className="lg:col-span-1">
                    <Card title="Bản đồ vị trí">
                         <MapPlaceholder staffMembers={mapStaff} />
                    </Card>
                </div>
            </div>
             <Card title="Truy cập nhanh">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link to="staff-location" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                        <p className="font-semibold text-navy-blue">Vị trí nhân viên</p>
                    </Link>
                    <Link to="visits" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                        <p className="font-semibold text-navy-blue">Lịch sử viếng thăm</p>
                    </Link>
                    <Link to="photos" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                        <p className="font-semibold text-navy-blue">Hình ảnh</p>
                    </Link>
                    <Link to="issues" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                        <p className="font-semibold text-navy-blue">Sự cố</p>
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default MonitorPortalPage;
