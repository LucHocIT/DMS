import React from 'react';
import Modal from '../Modal';

interface ImportSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    results: {
        success: number;
        failed: number;
    };
}

const ImportSuccessModal: React.FC<ImportSuccessModalProps> = ({ isOpen, onClose, results }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Kết quả Import">
            <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                    <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-lg leading-6 font-medium text-gray-900 mt-4">Import hoàn tất!</h3>
                <div className="mt-2 px-7 py-3">
                    <p className="text-sm text-gray-500">
                        Đã import thành công <span className="font-bold text-green-600">{results.success}</span> dòng.
                    </p>
                    <p className="text-sm text-gray-500">
                        Có <span className="font-bold text-red-600">{results.failed}</span> dòng bị lỗi.
                    </p>
                </div>
                <div className="items-center px-4 py-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-navy-blue text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-navy-blue/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-blue"
                    >
                        Đã hiểu
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default ImportSuccessModal;