import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import { MOCK_USER_PROFILE, MOCK_PROFILE_KPIS } from '../../constants';
import UpdateAvatarModal from '../../components/modals/UpdateAvatarModal';

const ProfilePage: React.FC = () => {
    const [user, setUser] = useState(MOCK_USER_PROFILE);
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);

    const handleAvatarUpdate = (newAvatar: string) => {
        setUser(prevUser => ({ ...prevUser, avatarUrl: newAvatar }));
    };

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <h2 className="text-2xl font-bold text-navy-blue">Hồ sơ cá nhân</h2>
                        <div className="flex items-center gap-3 mt-4 md:mt-0">
                            <Link to="/profile/change-password">
                                <button className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                    Đổi mật khẩu
                                </button>
                            </Link>
                            <Link to="/profile/info">
                                <button className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                    Xem chi tiết hồ sơ
                                </button>
                            </Link>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                        <Card className="text-center">
                             <div className="relative inline-block group mb-4">
                                <img src={user.avatarUrl} alt="Profile" className="w-32 h-32 rounded-full mx-auto" />
                                <button 
                                    onClick={() => setIsAvatarModalOpen(true)}
                                    className="absolute inset-0 w-full h-full bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </button>
                            </div>
                            <h3 className="text-xl font-bold text-navy-blue">{user.fullName}</h3>
                            <p className="text-gray-500">{user.position} ({user.role})</p>
                            <div className="mt-4 text-left space-y-2 text-sm">
                                <p><span className="font-semibold text-gray-600">Mã nhân viên:</span> {user.employeeCode}</p>
                                <p><span className="font-semibold text-gray-600">Khu vực:</span> {user.region}</p>
                            </div>
                        </Card>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                        <Card title="Chỉ số cá nhân">
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {MOCK_PROFILE_KPIS.map(kpi => (
                                    <div key={kpi.label} className="p-4 bg-light-gray rounded-lg flex items-center gap-4">
                                        {kpi.icon}
                                        <div>
                                            <p className="text-sm text-gray-500">{kpi.label}</p>
                                            <p className="font-bold text-navy-blue">{kpi.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
             <UpdateAvatarModal 
                isOpen={isAvatarModalOpen}
                onClose={() => setIsAvatarModalOpen(false)}
                currentAvatar={user.avatarUrl}
                onSave={handleAvatarUpdate}
            />
        </>
    );
};

export default ProfilePage;
