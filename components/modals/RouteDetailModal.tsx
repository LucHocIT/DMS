import React from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../Modal';
import { SalesRoute } from '../../types';
import StatusChip from '../StatusChip';

interface RouteDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  route: SalesRoute | null;
}

const RouteDetailModal: React.FC<RouteDetailModalProps> = ({ isOpen, onClose, route }) => {
  const navigate = useNavigate();

  if (!route) return null;

  const handleEdit = () => {
    onClose();
    navigate(`/routes/${route.id}/edit`);
  };

  const handleOpenMap = () => {
    onClose();
    navigate(`/routes/${route.id}/map`);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết tuyến - ${route.name}`} size="lg">
        <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-light-gray rounded-lg">
                <div><p className="text-sm font-medium text-gray-500">Mã tuyến</p><p className="font-semibold text-navy-blue">{route.id}</p></div>
                <div><p className="text-sm font-medium text-gray-500">Nhân viên</p><p className="font-semibold text-navy-blue">{route.staffAssigned}</p></div>
                <div><p className="text-sm font-medium text-gray-500">Ngày viếng thăm</p><p className="font-semibold text-navy-blue">{route.visitDay}</p></div>
                <div><p className="text-sm font-medium text-gray-500">Tần suất</p><p className="font-semibold text-navy-blue">{route.frequency}</p></div>
                <div><p className="text-sm font-medium text-gray-500">Số lượng KH</p><p className="font-semibold text-navy-blue">{route.totalCustomers}</p></div>
                <div><p className="text-sm font-medium text-gray-500">Trạng thái</p><StatusChip status={route.status} /></div>
            </div>
            
            <div>
                <h4 className="font-semibold text-navy-blue mb-2">Danh sách khách hàng ({route.customers.length})</h4>
                <div className="max-h-60 overflow-y-auto border rounded-lg">
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-100 sticky top-0">
                            <tr>
                                <th className="text-left py-2 px-3 font-medium">Mã KH</th>
                                <th className="text-left py-2 px-3 font-medium">Tên khách hàng</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                        {route.customers.length > 0 ? route.customers.map(c => (
                            <tr key={c.id}>
                                <td className="py-2 px-3">{c.code}</td>
                                <td className="py-2 px-3">{c.name}</td>
                            </tr>
                        )) : (
                            <tr><td colSpan={2} className="py-4 px-3 text-center text-gray-500">Chưa có khách hàng trong tuyến.</td></tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <button onClick={handleOpenMap} className="px-4 py-2 bg-aqua-blue text-white rounded-lg hover:bg-aqua-blue/90">Xem bản đồ</button>
                <button onClick={handleEdit} className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">Chỉnh sửa tuyến</button>
            </div>
        </div>
    </Modal>
  );
};

export default RouteDetailModal;