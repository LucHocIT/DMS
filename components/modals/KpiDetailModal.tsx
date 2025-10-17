import React from 'react';
import Modal from '../Modal';
import { KpiSummaryData } from '../../types';
import KpiRadarChart from '../charts/KpiRadarChart';

interface KpiDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: KpiSummaryData | null;
}

const KpiDetailModal: React.FC<KpiDetailModalProps> = ({ isOpen, onClose, data }) => {
  if (!data) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết KPI - ${data.staff.name}`} size="xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h4 className="font-semibold text-navy-blue mb-2">Thông tin nhân viên</h4>
                <div className="flex items-center gap-4 p-4 bg-light-gray rounded-lg">
                    <img src={data.staff.avatar} alt={data.staff.name} className="w-16 h-16 rounded-full" />
                    <div>
                        <p className="font-bold">{data.staff.name}</p>
                        <p className="text-sm text-gray-600">Mã NV: NV00{data.id}</p>
                    </div>
                </div>
                <h4 className="font-semibold text-navy-blue mt-4 mb-2">Chỉ số chính</h4>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                        <tbody>
                             <tr className="border-b"><td className="py-2 font-medium text-gray-600">Doanh thu</td><td className="py-2 text-right">{data.revenue.toLocaleString()} VND</td></tr>
                             <tr className="border-b"><td className="py-2 font-medium text-gray-600">Đơn hàng</td><td className="py-2 text-right">{data.orders}</td></tr>
                             <tr className="border-b"><td className="py-2 font-medium text-gray-600">Lượt viếng thăm</td><td className="py-2 text-right">{data.visits}</td></tr>
                             <tr className="border-b"><td className="py-2 font-medium text-gray-600">Khách hàng mới</td><td className="py-2 text-right">{data.newCustomers}</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
             <div>
                <h4 className="font-semibold text-navy-blue mb-2">Biểu đồ hiệu suất KPI</h4>
                 <KpiRadarChart data={data.kpis} />
            </div>
        </div>
        <div className="flex justify-end pt-4">
            <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">Xuất báo cáo cá nhân</button>
        </div>
    </Modal>
  );
};

export default KpiDetailModal;
