import React, { useState, useEffect } from 'react';
import Modal from '../Modal';

interface VerifyCurrentPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onVerify: (password: string) => void;
    passwordToVerify: string;
}

const VerifyCurrentPasswordModal: React.FC<VerifyCurrentPasswordModalProps> = ({ isOpen, onClose, onVerify, passwordToVerify }) => {
    const [enteredPassword, setEnteredPassword] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setEnteredPassword('');
            setError('');
        }
    }, [isOpen]);

    const handleVerifyClick = () => {
        if (enteredPassword === passwordToVerify) {
            onVerify(enteredPassword);
        } else {
            setError('Mật khẩu hiện tại không chính xác. Vui lòng thử lại.');
        }
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Xác thực mật khẩu">
            <div className="space-y-4">
                <p className="text-gray-600">Để đảm bảo an toàn, vui lòng nhập lại mật khẩu hiện tại của bạn để xác nhận thay đổi.</p>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Mật khẩu hiện tại</label>
                    <input 
                        type="password"
                        value={enteredPassword}
                        onChange={(e) => setEnteredPassword(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                        autoFocus
                    />
                </div>
                 {error && <p className="text-sm text-red-600">{error}</p>}
                <div className="flex justify-end gap-3 pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Hủy
                    </button>
                    <button onClick={handleVerifyClick} className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                        Xác nhận
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default VerifyCurrentPasswordModal;
