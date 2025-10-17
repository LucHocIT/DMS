import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import MapPlaceholder from '../components/MapPlaceholder';
import { 
    MOCK_DASHBOARD_KPIS, 
    MOCK_DASHBOARD_STAFF_ACTIVITY,
    MOCK_DASHBOARD_ALERTS,
    QUICK_ACTION_LINKS 
} from '../constants';
import SparklineChart from '../components/charts/SparklineChart';
import DashboardCircularProgress from '../components/DashboardCircularProgress';
import DashboardKpiByStaffChart from '../components/DashboardKpiByStaffChart';
import DashboardKpiDetailModal from '../components/DashboardKpiDetailModal';
import DashboardStaffDetailModal from '../components/DashboardStaffDetailModal';
import DashboardAlertDetailModal from '../components/DashboardAlertDetailModal';
// FIX: Import StaffMember type to correctly map data for the MapPlaceholder component.
import { DashboardKpi, DashboardStaffActivity, DashboardAlert, StaffMember } from '../types';

const Dashboard: React.FC = () => {
    const [modals, setModals] = useState({
        kpi: false,
        staff: false,
        alert: false,
    });
    const [selectedKpi, setSelectedKpi] = useState<DashboardKpi | null>(null);
    const [selectedStaff, setSelectedStaff] = useState<DashboardStaffActivity | null>(null);
    const [selectedAlert, setSelectedAlert] = useState<DashboardAlert | null>(null);

    const openModal = (type: 'kpi' | 'staff' | 'alert', data: any) => {
        if (type === 'kpi') setSelectedKpi(data);
        if (type === 'staff') setSelectedStaff(data);
        if (type === 'alert') setSelectedAlert(data);
        setModals(prev => ({ ...prev, [type]: true }));
    };

    const closeModal = (type: 'kpi' | 'staff' | 'alert') => {
        setModals(prev => ({ ...prev, [type]: false }));
    };

    const alertSeverityClasses = {
        urgent: 'border-l-4 border-status-red bg-red-50',
        attention: 'border-l-4 border-status-yellow bg-yellow-50',
        ok: 'border-l-4 border-status-green bg-green-50',
    };

    // FIX: Convert DashboardStaffActivity[] to StaffMember[] to match the prop type required by MapPlaceholder.
    const staffForMap: StaffMember[] = MOCK_DASHBOARD_STAFF_ACTIVITY.map(staff => ({
        id: staff.id,
        name: staff.name,
        avatar: staff.avatar,
        status: staff.status,
        location: staff.area,
        lastSeen: staff.checkIn ? `Checked in at ${staff.checkIn}` : 'Not checked in',
    }));

    return (
        <>
            <div className="space-y-6">
                {/* Quick Action Toolbar */}
                <Card>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {QUICK_ACTION_LINKS.map(link => (
                            <Link key={link.path} to={link.path} className="flex flex-col items-center justify-center p-4 bg-light-gray rounded-lg text-center text-navy-blue font-semibold hover:bg-gray-200 hover:shadow-md transition-all duration-300">
                                <div className="mb-2">{React.cloneElement(link.icon, { className: 'h-8 w-8' })}</div>
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column: KPIs and Alerts */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* KPI & Sales Summary */}
                        <Card title="KPI & Sales Summary">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {MOCK_DASHBOARD_KPIS.map((kpi, index) => (
                                    <div key={kpi.id} className="p-4 bg-light-gray rounded-lg cursor-pointer hover:shadow-lg transition-shadow animate-fade-in" style={{animationDelay: `${index * 100}ms`}} onClick={() => openModal('kpi', kpi)}>
                                        <h4 className="text-sm font-medium text-gray-500 truncate">{kpi.title}</h4>
                                        <div className="flex justify-between items-baseline mt-1">
                                            {kpi.progress ? (
                                                <DashboardCircularProgress percentage={kpi.progress} />
                                            ) : (
                                                <p className="text-2xl font-bold text-navy-blue">{kpi.value}</p>
                                            )}
                                            <p className={`text-sm font-semibold ${kpi.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                                                {kpi.change}
                                            </p>
                                        </div>
                                        {kpi.sparklineData.length > 0 && <SparklineChart data={kpi.sparklineData} color="#002B5B" />}
                                    </div>
                                ))}
                            </div>
                        </Card>
                        
                        {/* Alerts & Notifications */}
                        <Card title="Alerts & Notifications" actions={<span className="bg-status-red text-white text-xs font-bold px-2 py-1 rounded-full">3</span>}>
                             <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                                {MOCK_DASHBOARD_ALERTS.map(alert => (
                                    <div key={alert.id} onClick={() => openModal('alert', alert)} className={`p-3 rounded-lg cursor-pointer ${alertSeverityClasses[alert.severity]}`}>
                                        <p className="font-semibold text-sm text-gray-800">{alert.message}</p>
                                        <p className="text-xs text-gray-500">{alert.timestamp}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Field Activity */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card title="Field Activity Snapshot">
                             <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                                <div>
                                    <MapPlaceholder staffMembers={staffForMap} />
                                </div>
                                <div className="max-h-96 overflow-y-auto space-y-2 pr-2">
                                     {MOCK_DASHBOARD_STAFF_ACTIVITY.map(staff => (
                                        <div key={staff.id} onClick={() => openModal('staff', staff)} className="flex items-center gap-3 p-2 bg-light-gray rounded-lg cursor-pointer hover:bg-gray-200">
                                            <img src={staff.avatar} alt={staff.name} className="w-10 h-10 rounded-full" />
                                            <div className="flex-grow">
                                                <p className="font-semibold text-sm">{staff.name}</p>
                                                <p className="text-xs text-gray-600">{staff.route}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-sm text-navy-blue">{staff.kpi}%</p>
                                                <p className="text-xs text-gray-500">KPI</p>
                                            </div>
                                        </div>
                                     ))}
                                </div>
                            </div>
                        </Card>
                        <Card title="Today's KPI by Staff">
                           <DashboardKpiByStaffChart data={MOCK_DASHBOARD_STAFF_ACTIVITY} />
                        </Card>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <DashboardKpiDetailModal isOpen={modals.kpi} onClose={() => closeModal('kpi')} kpi={selectedKpi} />
            <DashboardStaffDetailModal isOpen={modals.staff} onClose={() => closeModal('staff')} staff={selectedStaff} />
            <DashboardAlertDetailModal isOpen={modals.alert} onClose={() => closeModal('alert')} alert={selectedAlert} />
        </>
    );
};

export default Dashboard;
