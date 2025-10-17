import React, { useState } from 'react';
import Modal from '../Modal';

interface RejectReasonModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (reason: string) => void;
}

const RejectReasonModal: React.FC<RejectReasonModalProps> = ({ isOpen, onClose, onConfirm }) => {
    const [reason, setReason] = useState('');

    const handleConfirm = () => {
        if (reason.trim()) {
            onConfirm(reason);
            setReason('');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Lý do từ chối">
            <div className="space-y-4">
                <p className="text-gray-600">Vui lòng nhập lý do từ chối khách hàng/nhà phân phối này.</p>
                <div>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        rows={4}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-navy-blue focus:ring-navy-blue"
                        placeholder="Ví dụ: Thông tin không chính xác, hình ảnh không hợp lệ..."
                    />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Hủy
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={!reason.trim()}
                        className="px-4 py-2 bg-status-red text-white rounded-lg hover:bg-red-600 disabled:bg-gray-400"
                    >
                        Xác nhận từ chối
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default RejectReasonModal;