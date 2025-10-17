import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Card from '../../components/Card';
import VerifyCurrentPasswordModal from '../../components/modals/VerifyCurrentPasswordModal';

const ChangePasswordPage: React.FC = () => {
    const navigate = useNavigate();
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword.length < 8) {
            setError('Mật khẩu mới phải có ít nhất 8 ký tự.');
            return;
        }
        if (!/\d/.test(newPassword) || !/[a-zA-Z]/.test(newPassword)) {
            setError('Mật khẩu mới phải bao gồm cả chữ và số.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp.');
            return;
        }
        
        setIsVerifyModalOpen(true);
    };

    const handleVerify = (password: string) => {
        // Here you would verify the old password
        console.log('Verifying old password:', password);
        console.log('Changing to new password:', newPassword);
        
        // Assuming verification is successful
        setIsVerifyModalOpen(false);
        // Show a success notification (e.g., using a toast library)
        alert('Đổi mật khẩu thành công!');
        navigate('/profile');
    };

    return (
        <>
            <div className="max-w-2xl mx-auto">
                 <div className="mb-4">
                     <Link to="/profile" className="text-navy-blue hover:text-aqua-blue font-semibold">
                        &larr; Quay lại hồ sơ
                    </Link>
                </div>
                <Card>
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-gray mb-4">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-navy-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-navy-blue">Đổi mật khẩu</h2>
                        <p className="text-gray-500 mt-1">Để bảo mật, vui lòng không chia sẻ mật khẩu cho người khác.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Mật khẩu hiện tại</label>
                            <input 
                                type="password" 
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" 
                                required 
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Mật khẩu mới</label>
                            <input 
                                type="password" 
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" 
                                required 
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Xác nhận mật khẩu mới</label>
                            <input 
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" 
                                required 
                            />
                        </div>

                        {error && <p className="text-sm text-red-600">{error}</p>}

                        <div className="pt-4">
                            <button type="submit" className="w-full px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                Xác nhận đổi mật khẩu
                            </button>
                        </div>
                    </form>
                </Card>
            </div>
            <VerifyCurrentPasswordModal
                isOpen={isVerifyModalOpen}
                onClose={() => setIsVerifyModalOpen(false)}
                onVerify={handleVerify}
                passwordToVerify={currentPassword}
            />
        </>
    );
};

export default ChangePasswordPage;
