import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import StatusChip from '../../components/StatusChip';
import { MOCK_PENDING_DISTRIBUTORS } from '../../constants';
import { PendingDistributor, Status } from '../../types';
import PhotoViewerModal from '../../components/modals/PhotoViewerModal';
import MapViewerModal from '../../components/modals/MapViewerModal';
import ConfirmApproveModal from '../../components/modals/ConfirmApproveModal';
import RejectReasonModal from '../../components/modals/RejectReasonModal';
import Toast from '../../components/Toast';
// FIX: Import MapPlaceholder component to resolve 'Cannot find name' error.
import MapPlaceholder from '../../components/MapPlaceholder';

const DistributorDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [distributor, setDistributor] = useState<PendingDistributor | null>(null);

    // Modals state
    const [modal, setModal] = useState<'approve' | 'reject' | 'photos' | 'map' | null>(null);
    const [photoInitialIndex, setPhotoInitialIndex] = useState(0);

     // Toast state
    const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({ show: false, message: '', type: 'success' });

    useEffect(() => {
        const found = MOCK_PENDING_DISTRIBUTORS.find(c => c.id.toString() === id);
        if (found) {
            setDistributor(found);
        } else {
            navigate('/customers/distributors/pending');
        }
    }, [id, navigate]);

    if (!distributor) return <div>Loading...</div>;

    const handleOpenPhotos = (index: number) => {
        setPhotoInitialIndex(index);
        setModal('photos');
    };

    const handleConfirmApprove = () => {
        setDistributor({ ...distributor, status: Status.Approved });
        setModal(null);
        setToast({ show: true, message: 'Nhà phân phối đã được duyệt!', type: 'success' });
    };

    const handleConfirmReject = (reason: string) => {
        console.log('Reason for rejection:', reason);
        setDistributor({ ...distributor, status: Status.Rejected });
        setModal(null);
        setToast({ show: true, message: 'Nhà phân phối đã bị từ chối.', type: 'success' });
    };

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-navy-blue">{distributor.name}</h2>
                            <p className="text-gray-500">Mã NPP: {distributor.code} - Khu vực: {distributor.area}</p>
                        </div>
                        <div className="flex items-center gap-3 mt-4 md:mt-0">
                            <button onClick={() => navigate(-1)} className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                Quay lại
                            </button>
                            <button onClick={() => setModal('reject')} className="px-4 py-2 text-sm bg-status-red text-white rounded-lg hover:bg-red-600">
                                Từ chối
                            </button>
                            <button onClick={() => setModal('approve')} className="px-4 py-2 text-sm bg-status-green text-white rounded-lg hover:bg-green-600">
                                Duyệt
                            </button>
                        </div>
                    </div>
                </Card>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Card title="Thông tin chung">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                <div><p className="font-medium text-gray-500">Người đại diện</p><p>{distributor.representative}</p></div>
                                <div><p className="font-medium text-gray-500">Mã số thuế</p><p>{distributor.taxId}</p></div>
                                <div><p className="font-medium text-gray-500">Giấy phép KD</p><p>{distributor.license}</p></div>
                                <div><p className="font-medium text-gray-500">Ngày tạo</p><p>{distributor.createdDate}</p></div>
                            </div>
                        </Card>
                        <Card title="Hình ảnh minh chứng">
                             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {distributor.evidencePhotos.map((photo, index) => (
                                    <div key={photo.id} className="cursor-pointer group relative" onClick={() => handleOpenPhotos(index)}>
                                        <img src={photo.url} alt={photo.description} className="w-full h-32 object-cover rounded-lg" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-lg">
                                            <p className="text-white text-center font-semibold">{photo.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                     <div className="lg:col-span-1 space-y-6">
                        <Card title="Địa chỉ & Vị trí">
                            <p className="text-sm mb-4">{distributor.address}</p>
                             <div className="h-64 w-full rounded-lg overflow-hidden cursor-pointer" onClick={() => setModal('map')}>
                                 <MapPlaceholder customers={[{id: distributor.id, code: distributor.code, name: distributor.name, address: distributor.address, orderIndex: 1, location: distributor.gps, owner: ''}]} />
                            </div>
                        </Card>
                        <Card title="Trạng thái">
                            <StatusChip status={distributor.status} />
                        </Card>
                    </div>
                </div>
            </div>

            <PhotoViewerModal isOpen={modal === 'photos'} onClose={() => setModal(null)} photos={distributor.evidencePhotos} initialIndex={photoInitialIndex} />
            <MapViewerModal isOpen={modal === 'map'} onClose={() => setModal(null)} location={distributor.gps} title={distributor.name} />
            <ConfirmApproveModal
                isOpen={modal === 'approve'}
                onClose={() => setModal(null)}
                onConfirm={handleConfirmApprove}
                title="Xác nhận duyệt NPP"
                message={`Bạn có chắc muốn duyệt nhà phân phối "${distributor.name}"?`}
            />
            <RejectReasonModal
                isOpen={modal === 'reject'}
                onClose={() => setModal(null)}
                onConfirm={handleConfirmReject}
            />
             <Toast
                show={toast.show}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast(prev => ({ ...prev, show: false }))}
            />
        </>
    );
};

export default DistributorDetailPage;