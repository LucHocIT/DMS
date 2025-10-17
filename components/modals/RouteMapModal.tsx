import React from 'react';
import Modal from '../Modal';
import MapPlaceholder from '../MapPlaceholder';
import { MOCK_ROUTES } from '../../constants';

interface RouteMapModalProps {
    isOpen: boolean;
    onClose: () => void;
    routeName: string;
}

const RouteMapModal: React.FC<RouteMapModalProps> = ({ isOpen, onClose, routeName }) => {
    // Find the route data. In a real app, this would be a prop or a fetch.
    const route = MOCK_ROUTES.find(r => r.name === routeName);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Bản đồ tuyến: ${routeName}`} size="xl">
            <div className="space-y-4">
                <div className="w-full h-[60vh]">
                    <MapPlaceholder customers={route?.customers} showPolyline={true} />
                </div>
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Fit to Bounds
                    </button>
                     <button className="px-4 py-2 text-sm bg-aqua-blue text-white rounded-lg hover:bg-aqua-blue/90">
                        Export Screenshot
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default RouteMapModal;