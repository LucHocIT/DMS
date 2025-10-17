import React from 'react';
import Modal from './Modal';
import { DashboardKpi } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface KpiDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    kpi: DashboardKpi | null;
}

const mockDetailData = [
    { name: 'Target', value: 1200 },
    { name: 'Actual', value: 1050 },
];

const DashboardKpiDetailModal: React.FC<KpiDetailModalProps> = ({ isOpen, onClose, kpi }) => {
    if (!kpi) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết KPI: ${kpi.title}`} size="lg">
            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-light-gray rounded-lg">
                    <h3 className="font-bold text-lg text-navy-blue">Tổng quan</h3>
                    <div className="flex items-center gap-2">
                        <select className="text-sm rounded-md border-gray-300 shadow-sm">
                            <option>Tháng này</option>
                            <option>Tháng trước</option>
                        </select>
                         <select className="text-sm rounded-md border-gray-300 shadow-sm">
                            <option>Tất cả NV</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500">Mục tiêu</p>
                        <p className="text-2xl font-bold text-gray-700">1.5B ₫</p>
                    </div>
                     <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500">Thực tế</p>
                        <p className="text-2xl font-bold text-navy-blue">{kpi.value}</p>
                    </div>
                </div>

                <div>
                     <h4 className="font-semibold text-navy-blue mb-2">Biểu đồ so sánh</h4>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <BarChart data={mockDetailData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis type="category" dataKey="name" width={60} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#002B5B" barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Đóng
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default DashboardKpiDetailModal;
