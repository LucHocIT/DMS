import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusChip from '../../components/StatusChip';
import { MOCK_PENDING_DISTRIBUTORS } from '../../constants';
import { PendingDistributor, Status } from '../../types';
import ConfirmApproveModal from '../../components/modals/ConfirmApproveModal';
import RejectReasonModal from '../../components/modals/RejectReasonModal';
import Toast from '../../components/Toast';

const DistributorPendingPage: React.FC = () => {
    const navigate = useNavigate();
    const [distributors, setDistributors] = useState(MOCK_PENDING_DISTRIBUTORS);
    const [filterStatus, setFilterStatus] = useState('All');

    // Modals state
    const [modal, setModal] = useState<'approve' | 'reject' | null>(null);
    const [selectedDistributor, setSelectedDistributor] = useState<PendingDistributor | null>(null);
    
    // Toast state
    const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({ show: false, message: '', type: 'success' });


    const filteredDistributors = useMemo(() => {
        return distributors.filter(d => filterStatus === 'All' || d.status === filterStatus);
    }, [distributors, filterStatus]);

    const handleAction = (action: 'approve' | 'reject', distributor: PendingDistributor) => {
        setSelectedDistributor(distributor);
        setModal(action);
    };

    const handleConfirmApprove = () => {
        if (!selectedDistributor) return;
        setDistributors(prev => prev.map(d => d.id === selectedDistributor.id ? { ...d, status: Status.Approved } : d));
        setModal(null);
        setToast({ show: true, message: 'Nhà phân phối đã được duyệt thành công!', type: 'success' });
    };

    const handleConfirmReject = (reason: string) => {
        if (!selectedDistributor) return;
        console.log(`Rejecting distributor ${selectedDistributor.code} for reason: ${reason}`);
        setDistributors(prev => prev.map(d => d.id === selectedDistributor.id ? { ...d, status: Status.Rejected } : d));
        setModal(null);
        setToast({ show: true, message: 'Đã từ chối nhà phân phối.', type: 'success' });
    };

    return (
        <>
            <Card title="Nhà phân phối chờ duyệt" actions={
                <select 
                    className="rounded-md border-gray-300 shadow-sm sm:text-sm"
                    onChange={e => setFilterStatus(e.target.value)}
                >
                    <option value="All">Tất cả</option>
                    <option value={Status.Pending}>Chờ duyệt</option>
                    <option value={Status.Approved}>Đã duyệt</option>
                    <option value={Status.Rejected}>Đã từ chối</option>
                </select>
            }>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Mã NPP</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Tên NPP</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Ngày tạo</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Trạng thái</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDistributors.map(distributor => (
                                <tr key={distributor.id} className="border-b hover:bg-light-gray">
                                    <td className="p-3">{distributor.code}</td>
                                    <td className="p-3 font-medium text-navy-blue">{distributor.name}</td>
                                    <td className="p-3">{distributor.createdDate}</td>
                                    <td className="p-3"><StatusChip status={distributor.status} /></td>
                                    <td className="p-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button onClick={() => navigate(`/customers/distributors/${distributor.id}`)} className="text-gray-600 hover:text-navy-blue">Chi tiết</button>
                                            <button onClick={() => handleAction('approve', distributor)} className="text-green-600 hover:text-green-800">Duyệt</button>
                                            <button onClick={() => handleAction('reject', distributor)} className="text-red-600 hover:text-red-800">Từ chối</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {selectedDistributor && (
                <>
                    <ConfirmApproveModal
                        isOpen={modal === 'approve'}
                        onClose={() => setModal(null)}
                        onConfirm={handleConfirmApprove}
                        title="Xác nhận duyệt NPP"
                        message={`Bạn có chắc muốn duyệt nhà phân phối "${selectedDistributor.name}"?`}
                    />
                    <RejectReasonModal
                        isOpen={modal === 'reject'}
                        onClose={() => setModal(null)}
                        onConfirm={handleConfirmReject}
                    />
                </>
            )}

            <Toast 
                show={toast.show}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast(prev => ({ ...prev, show: false }))}
            />
        </>
    );
};

export default DistributorPendingPage;