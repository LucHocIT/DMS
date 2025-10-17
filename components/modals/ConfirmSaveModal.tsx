import React from 'react';
import Modal from '../Modal';

interface ConfirmSaveModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const ConfirmSaveModal: React.FC<ConfirmSaveModalProps> = ({ isOpen, onClose, onConfirm }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Xác nhận lưu thay đổi">
            <p className="text-gray-600">Bạn có chắc muốn lưu các thay đổi đã thực hiện không?</p>
            <div className="flex justify-end gap-3 pt-4">
                <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                    Hủy
                </button>
                <button onClick={onConfirm} className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                    Xác nhận
                </button>
            </div>
        </Modal>
    );
};

export default ConfirmSaveModal;
