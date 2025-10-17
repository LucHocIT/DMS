import React from 'react';
import Modal from '../Modal';

interface ConfirmApproveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
}

const ConfirmApproveModal: React.FC<ConfirmApproveModalProps> = ({ isOpen, onClose, onConfirm, title, message }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <p className="text-gray-600">{message}</p>
            <div className="flex justify-end gap-3 pt-4">
                <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                    Hủy
                </button>
                <button onClick={onConfirm} className="px-4 py-2 bg-status-green text-white rounded-lg hover:bg-green-600">
                    Xác nhận
                </button>
            </div>
        </Modal>
    );
};

export default ConfirmApproveModal;