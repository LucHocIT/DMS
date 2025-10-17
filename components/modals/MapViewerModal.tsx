import React from 'react';
import Modal from '../Modal';
import MapPlaceholder from '../MapPlaceholder';

interface MapViewerModalProps {
    isOpen: boolean;
    onClose: () => void;
    location: { lat: number; lng: number };
    title: string;
}

const MapViewerModal: React.FC<MapViewerModalProps> = ({ isOpen, onClose, location, title }) => {
    // Mock customer for the map placeholder
    const mockCustomer = {
        id: 1,
        code: 'GPS',
        name: title,
        address: `Lat: ${location.lat}, Lng: ${location.lng}`,
        owner: '',
        orderIndex: 1,
        location: location
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Vị trí trên bản đồ - ${title}`} size="xl">
            <div className="w-full h-[60vh]">
                 <MapPlaceholder customers={[mockCustomer]} />
            </div>
        </Modal>
    );
};

export default MapViewerModal;