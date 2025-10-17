import React, { useState } from 'react';
import Card from '../../components/Card';
import { MOCK_MONITOR_PHOTOS } from '../../constants';
import { MonitorPhoto } from '../../types';
import PhotoViewerModal from '../../components/modals/PhotoViewerModal';

const PhotoMonitorPage: React.FC = () => {
    const [photos] = useState<MonitorPhoto[]>(MOCK_MONITOR_PHOTOS);
    const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

    return (
        <>
            <Card title="Hình ảnh từ thị trường" actions={
                 <div className="flex items-center gap-2">
                    <input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="rounded-md border-gray-300 shadow-sm sm:text-sm"/>
                    <select className="rounded-md border-gray-300 shadow-sm sm:text-sm">
                        <option>Loại ảnh: Tất cả</option>
                        <option>Storefront</option>
                        <option>Display</option>
                        <option>Signage</option>
                    </select>
                </div>
            }>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {photos.map((photo, index) => (
                        <div 
                            key={photo.id} 
                            className="group relative cursor-pointer"
                            onClick={() => setSelectedPhotoIndex(index)}
                        >
                            <img src={photo.url} alt={photo.description} className="w-full h-40 object-cover rounded-lg" />
                            <div className="absolute inset-0 bg-black/60 rounded-lg p-2 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-white font-bold text-sm truncate">{photo.customerName}</p>
                                <p className="text-gray-300 text-xs">{photo.staffName}</p>
                                <p className="text-gray-400 text-xs">{photo.timestamp}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
            <PhotoViewerModal
                isOpen={selectedPhotoIndex !== null}
                onClose={() => setSelectedPhotoIndex(null)}
                photos={photos}
                initialIndex={selectedPhotoIndex ?? 0}
            />
        </>
    );
};

export default PhotoMonitorPage;