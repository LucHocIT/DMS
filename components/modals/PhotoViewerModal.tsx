import React, { useState, useEffect } from 'react';
import Modal from '../Modal';
import { Photo, MonitorPhoto } from '../../types';

interface PhotoViewerModalProps {
    isOpen: boolean;
    onClose: () => void;
    photos: (Photo | MonitorPhoto)[];
    initialIndex?: number;
}

const PhotoViewerModal: React.FC<PhotoViewerModalProps> = ({ isOpen, onClose, photos, initialIndex = 0 }) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);

    useEffect(() => {
        setCurrentIndex(initialIndex);
    }, [initialIndex, isOpen]);

    if (!photos || photos.length === 0) return null;

    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? photos.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const isLastSlide = currentIndex === photos.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    const currentPhoto = photos[currentIndex];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Xem ảnh: ${currentPhoto.description}`} size="xl">
            <div className="relative">
                <div className="w-full h-[60vh] bg-gray-200 rounded-lg flex items-center justify-center">
                    <img src={currentPhoto.url} alt={currentPhoto.description} className="max-w-full max-h-full object-contain" />
                </div>
                 {photos.length > 1 && (
                    <>
                        <button onClick={goToPrevious} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/80">
                            &#10094;
                        </button>
                        <button onClick={goToNext} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/80">
                            &#10095;
                        </button>
                    </>
                )}
                <div className="absolute top-2 right-2 flex items-center gap-2">
                     <button className="bg-black/50 text-white p-2 rounded-full hover:bg-black/80" title="Download Image">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    </button>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
                    {currentIndex + 1} / {photos.length}
                </div>
            </div>
        </Modal>
    );
};

export default PhotoViewerModal;