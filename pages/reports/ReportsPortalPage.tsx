import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import { MOCK_PORTAL_KPIS } from '../../constants';
import SparklineChart from '../../components/charts/SparklineChart';
import ExportReportModal from '../../components/modals/ExportReportModal';
import Toast from '../../components/Toast';

const ReportsPortalPage: React.FC = () => {
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const handleExport = (action: 'download' | 'email') => {
        setIsExportModalOpen(false);
        setToastMessage(action === 'download' ? 'Báo cáo đang được tải xuống...' : 'Báo cáo đã được gửi qua email.');
        setShowToast(true);
    };

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <h2 className="text-2xl font-bold text-navy-blue">Báo cáo & KPI</h2>
                        <div className="flex items-center gap-2 mt-4 md:mt-0">
                            <button className="px-3 py-1.5 text-sm bg-navy-blue text-white rounded-md">Tuần</button>
                            <button className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md">Tháng</button>
                            <button className="px-3 py-1.5 text-sm bg-gray-200 text-gray-700 rounded-md">Quý</button>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOCK_PORTAL_KPIS.map((kpi, index) => (
                        <Card key={index}>
                            <h4 className="text-sm font-medium text-gray-500">{kpi.title}</h4>
                            <p className="text-2xl font-semibold text-navy-blue mt-1">{kpi.value}</p>
                            <p className={`text-xs ${kpi.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{kpi.trend}</p>
                            <div className="mt-4">
                                <SparklineChart data={kpi.data} color={index % 2 === 0 ? '#004E92' : '#00AEEF'} />
                            </div>
                        </Card>
                    ))}
                </div>

                <Card title="Lối tắt truy cập nhanh">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link to="kpi-summary" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                            <p className="font-semibold text-navy-blue">Tổng hợp KPI</p>
                        </Link>
                        <Link to="sales" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                            <p className="font-semibold text-navy-blue">Báo cáo Doanh số</p>
                        </Link>
                        <Link to="coverage" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                            <p className="font-semibold text-navy-blue">Báo cáo Độ phủ</p>
                        </Link>
                        <Link to="analytics" className="p-4 bg-light-gray rounded-lg text-center hover:bg-gray-200">
                            <p className="font-semibold text-navy-blue">Phân tích nâng cao</p>
                        </Link>
                    </div>
                </Card>
                 <Card>
                    <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-700">Xuất báo cáo tổng hợp</p>
                        <button onClick={() => setIsExportModalOpen(true)} className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                            Xuất báo cáo
                        </button>
                    </div>
                 </Card>
            </div>
            <ExportReportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} onExport={handleExport} />
            <Toast message={toastMessage} type="success" show={showToast} onClose={() => setShowToast(false)} />
        </>
    );
};

export default ReportsPortalPage;
