import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusChip from '../../components/StatusChip';
import { MOCK_PENDING_CUSTOMERS } from '../../constants';
import { PendingCustomer, Status } from '../../types';
import ConfirmApproveModal from '../../components/modals/ConfirmApproveModal';
import RejectReasonModal from '../../components/modals/RejectReasonModal';
import PhotoViewerModal from '../../components/modals/PhotoViewerModal';
import Toast from '../../components/Toast';

const ITEMS_PER_PAGE = 10;

const CustomerPendingPage: React.FC = () => {
    const navigate = useNavigate();
    const [customers, setCustomers] = useState(MOCK_PENDING_CUSTOMERS);
    const [filter, setFilter] = useState<{ status: string; search: string }>({ status: 'All', search: '' });
    const [currentPage, setCurrentPage] = useState(1);

    // Modals state
    const [modal, setModal] = useState<'approve' | 'reject' | 'photos' | null>(null);
    const [selectedCustomer, setSelectedCustomer] = useState<PendingCustomer | null>(null);
    
    // Toast state
    const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({ show: false, message: '', type: 'success' });


    const filteredCustomers = useMemo(() => {
        return customers
            .filter(c => filter.status === 'All' || c.status === filter.status)
            .filter(c => 
                c.name.toLowerCase().includes(filter.search.toLowerCase()) ||
                c.code.toLowerCase().includes(filter.search.toLowerCase())
            );
    }, [customers, filter]);

    const paginatedCustomers = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredCustomers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
    }, [filteredCustomers, currentPage]);

    const totalPages = Math.ceil(filteredCustomers.length / ITEMS_PER_PAGE);

    const handleAction = (action: 'approve' | 'reject', customer: PendingCustomer) => {
        setSelectedCustomer(customer);
        setModal(action);
    };

    const handleConfirmApprove = () => {
        if (!selectedCustomer) return;
        setCustomers(prev => prev.map(c => c.id === selectedCustomer.id ? { ...c, status: Status.Approved } : c));
        setModal(null);
        setToast({ show: true, message: 'Khách hàng đã được duyệt thành công!', type: 'success' });
    };

    const handleConfirmReject = (reason: string) => {
        if (!selectedCustomer) return;
        console.log(`Rejecting customer ${selectedCustomer.code} for reason: ${reason}`);
        setCustomers(prev => prev.map(c => c.id === selectedCustomer.id ? { ...c, status: Status.Rejected } : c));
        setModal(null);
        setToast({ show: true, message: 'Đã từ chối khách hàng.', type: 'success' });
    };
    
    const handleViewPhotos = (customer: PendingCustomer) => {
        setSelectedCustomer(customer);
        setModal('photos');
    };

    return (
        <>
            <Card title="Khách hàng chờ duyệt" actions={
                 <div className="flex items-center gap-2">
                    <input 
                        type="text" 
                        placeholder="Tìm theo tên, mã..." 
                        className="w-48 rounded-md border-gray-300 shadow-sm sm:text-sm"
                        onChange={e => setFilter(prev => ({ ...prev, search: e.target.value }))}
                    />
                    <select 
                        className="rounded-md border-gray-300 shadow-sm sm:text-sm"
                        onChange={e => setFilter(prev => ({ ...prev, status: e.target.value }))}
                    >
                        <option value="All">Tất cả</option>
                        <option value={Status.Pending}>Chờ duyệt</option>
                        <option value={Status.Approved}>Đã duyệt</option>
                        <option value={Status.Rejected}>Đã từ chối</option>
                    </select>
                </div>
            }>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Mã KH</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Tên cửa hàng</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">NVBH</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Ngày tạo</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Hình ảnh</th>
                                <th className="p-3 text-left text-sm font-semibold text-gray-600">Trạng thái</th>
                                <th className="p-3 text-center text-sm font-semibold text-gray-600">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedCustomers.map(customer => (
                                <tr key={customer.id} className="border-b hover:bg-light-gray">
                                    <td className="p-3">{customer.code}</td>
                                    <td className="p-3 font-medium text-navy-blue">{customer.name}</td>
                                    <td className="p-3">{customer.ownerRep}</td>
                                    <td className="p-3">{customer.createdDate}</td>
                                    <td className="p-3">
                                        <button onClick={() => handleViewPhotos(customer)} className="text-aqua-blue hover:underline">
                                            Xem ({customer.photos.length})
                                        </button>
                                    </td>
                                    <td className="p-3"><StatusChip status={customer.status} /></td>
                                    <td className="p-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <button onClick={() => navigate(`/customers/${customer.id}`)} className="text-gray-600 hover:text-navy-blue">Chi tiết</button>
                                            <button onClick={() => handleAction('approve', customer)} className="text-green-600 hover:text-green-800">Duyệt</button>
                                            <button onClick={() => handleAction('reject', customer)} className="text-red-600 hover:text-red-800">Từ chối</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {totalPages > 1 && (
                    <div className="flex justify-between items-center pt-4">
                        <span className="text-sm text-gray-700">
                            Trang {currentPage} / {totalPages}
                        </span>
                        <div className="flex gap-2">
                            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Trước</button>
                            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Sau</button>
                        </div>
                    </div>
                )}
            </Card>

            {selectedCustomer && (
                <>
                    <ConfirmApproveModal
                        isOpen={modal === 'approve'}
                        onClose={() => setModal(null)}
                        onConfirm={handleConfirmApprove}
                        title="Xác nhận duyệt khách hàng"
                        message={`Bạn có chắc muốn duyệt khách hàng "${selectedCustomer.name}"?`}
                    />
                    <RejectReasonModal
                        isOpen={modal === 'reject'}
                        onClose={() => setModal(null)}
                        onConfirm={handleConfirmReject}
                    />
                    <PhotoViewerModal 
                        isOpen={modal === 'photos'}
                        onClose={() => setModal(null)}
                        photos={selectedCustomer.photos}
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

export default CustomerPendingPage;