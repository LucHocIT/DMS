import React, { useState } from 'react';
import Modal from '../Modal';
import { MonitorVisit } from '../../types';
import PhotoViewerModal from './PhotoViewerModal';

interface VisitDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    visit: MonitorVisit | null;
}

const VisitDetailModal: React.FC<VisitDetailModalProps> = ({ isOpen, onClose, visit }) => {
    const [isPhotoViewerOpen, setIsPhotoViewerOpen] = useState(false);

    if (!visit) return null;

    return (
        <>
        <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết viếng thăm: ${visit.customerName}`} size="xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <CardSection title="Thông tin khách hàng">
                        <p><strong>Mã KH:</strong> {visit.customerCode}</p>
                        <p><strong>Địa chỉ:</strong> {visit.customerAddress}</p>
                    </CardSection>

                     <CardSection title="Hoạt động của nhân viên">
                         <div className="flex items-center gap-3 mb-2">
                             <img src={visit.staffAvatar} alt={visit.staffName} className="w-10 h-10 rounded-full" />
                            <span>{visit.staffName}</span>
                         </div>
                        <p><strong>Check-in:</strong> {visit.checkInTime}</p>
                        <p><strong>Check-out:</strong> {visit.checkOutTime}</p>
                        <p><strong>Thời gian tại điểm:</strong> {visit.duration}</p>
                     </CardSection>
                     
                      <CardSection title="Tuân thủ">
                         <p><strong>Trong tuyến:</strong> {visit.isOnRoute ? '✅ Đúng' : '❌ Lệch'}</p>
                         <p><strong>Có đơn hàng:</strong> {visit.hasOrder ? '✅ Có' : '❌ Không'}</p>
                         {visit.orderAmount && <p><strong>Giá trị đơn:</strong> {visit.orderAmount.toLocaleString()} VND</p>}
                     </CardSection>
                </div>
                 <div className="space-y-4">
                    <CardSection title={`Hình ảnh (${visit.photos.length})`}>
                        {visit.photos.length > 0 ? (
                            <div className="grid grid-cols-3 gap-2">
                                {visit.photos.map(photo => (
                                    <img 
                                        key={photo.id}
                                        src={photo.url} 
                                        alt={photo.description}
                                        className="w-full h-24 object-cover rounded-md cursor-pointer"
                                        onClick={() => setIsPhotoViewerOpen(true)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-500">Không có hình ảnh nào.</p>
                        )}
                    </CardSection>
                </div>
            </div>
        </Modal>
        {visit && <PhotoViewerModal isOpen={isPhotoViewerOpen} onClose={() => setIsPhotoViewerOpen(false)} photos={visit.photos} />}
        </>
    );
};

const CardSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="p-4 bg-light-gray rounded-lg">
    <h4 className="font-semibold text-navy-blue border-b pb-2 mb-2">{title}</h4>
    <div className="text-sm space-y-1">{children}</div>
  </div>
);

export default VisitDetailModal;