import React, { useState, useRef } from 'react';
import Modal from '../Modal';

interface UpdateAvatarModalProps {
    isOpen: boolean;
    onClose: () => void;
    currentAvatar: string;
    onSave: (newAvatar: string) => void;
}

const UpdateAvatarModal: React.FC<UpdateAvatarModalProps> = ({ isOpen, onClose, currentAvatar, onSave }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const handleSave = () => {
        if (preview) {
            onSave(preview);
        }
        onClose();
    };
    
    const handleClose = () => {
        setPreview(null);
        setFile(null);
        onClose();
    }

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title="Cập nhật ảnh đại diện">
            <div className="flex flex-col items-center space-y-4">
                <div className="w-40 h-40 rounded-full overflow-hidden bg-gray-200">
                    <img src={preview || currentAvatar} alt="Avatar Preview" className="w-full h-full object-cover" />
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/png, image/jpeg"
                    className="hidden"
                />
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-light-gray text-navy-blue rounded-lg hover:bg-gray-200"
                >
                    {file ? 'Chọn ảnh khác' : 'Tải ảnh lên'}
                </button>
                 {file && <p className="text-sm text-gray-600">Tệp đã chọn: {file.name}</p>}
                <div className="flex justify-end gap-3 pt-4 w-full">
                    <button onClick={handleClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                        Hủy
                    </button>
                    <button 
                        onClick={handleSave} 
                        disabled={!file}
                        className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 disabled:bg-gray-400"
                    >
                        Lưu
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default UpdateAvatarModal;
