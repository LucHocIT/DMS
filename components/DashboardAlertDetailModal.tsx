import React from 'react';
import Modal from './Modal';
import { DashboardAlert } from '../types';

interface AlertDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    alert: DashboardAlert | null;
}

const DashboardAlertDetailModal: React.FC<AlertDetailModalProps> = ({ isOpen, onClose, alert }) => {
    if (!alert) return null;
    
    const severityClasses = {
        urgent: 'bg-red-100 text-status-red',
        attention: 'bg-yellow-100 text-status-yellow',
        ok: 'bg-green-100 text-status-green',
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Chi tiết cảnh báo">
            <div className="space-y-4">
                <div className={`p-4 rounded-lg ${severityClasses[alert.severity]}`}>
                    <h3 className="font-bold text-lg">{alert.message}</h3>
                    <p className="text-sm">Thời gian: {alert.timestamp}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-gray-700">Chi tiết vấn đề</h4>
                    <p className="mt-1 text-gray-600">{alert.details}</p>
                </div>

                 <div className="flex justify-end gap-3 pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Đóng
                    </button>
                    <button className="px-4 py-2 bg-accent-orange text-white rounded-lg hover:bg-accent-orange/90">
                        Giao việc
                    </button>
                    <button className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                        Đánh dấu đã xử lý
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default DashboardAlertDetailModal;
