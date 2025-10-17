
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import ConfirmSaveModal from '../../components/modals/ConfirmSaveModal';
import { MOCK_USER_PROFILE } from '../../constants';
import type { UserProfile } from '../../types';
// FIX: Import StatusChip component to resolve 'Cannot find name' error.
import StatusChip from '../../components/StatusChip';
// FIX: Import Status enum to use its members for type safety.
import { Status } from '../../types';

interface FormSectionProps {
    title: string;
    children: React.ReactNode;
}

const FormSection: React.FC<FormSectionProps> = ({ title, children }) => (
    <Card>
        <details open>
            <summary className="font-semibold text-lg text-navy-blue cursor-pointer">{title}</summary>
            <div className="mt-4 pt-4 border-t border-gray-200">
                {children}
            </div>
        </details>
    </Card>
);

interface TextInputProps {
    label: string;
    id: keyof UserProfile | string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    type?: string;
    required?: boolean;
    disabled?: boolean;
    isSelect?: boolean;
    options?: string[];
}

const FormInput: React.FC<TextInputProps> = ({ label, id, value, onChange, type = "text", required = false, disabled = false, isSelect = false, options = [] }) => (
    <div>
        <label htmlFor={id.toString()} className="block text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500">*</span>}</label>
        {isSelect ? (
             <select id={id.toString()} name={id.toString()} value={value} onChange={onChange} disabled={disabled} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-navy-blue focus:ring-navy-blue sm:text-sm">
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        ) : (
            <input type={type} id={id.toString()} name={id.toString()} value={value} onChange={onChange} required={required} disabled={disabled} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-navy-blue focus:ring-navy-blue sm:text-sm disabled:bg-gray-100" />
        )}
    </div>
);


const ProfileInfoPage: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState(MOCK_USER_PROFILE);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    // FIX: Update handleChange to be type-safe for nested address object. This resolves the "Spread types may only be created from object types" error.
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name.startsWith('address.')) {
            const key = name.substring('address.'.length) as keyof UserProfile['address'];
            setFormData(prev => ({
                ...prev,
                address: {
                    ...prev.address,
                    [key]: value
                }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsConfirmModalOpen(true);
    };

    const handleConfirmSave = () => {
        console.log('Saved data:', formData);
        setIsConfirmModalOpen(false);
        // Here you would typically make an API call
        // On success:
        navigate('/profile');
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-6">
                <Card>
                    <div className="flex items-center justify-between">
                         <h2 className="text-2xl font-bold text-navy-blue">Chi tiết hồ sơ</h2>
                         <div className="flex items-center gap-3">
                            <button type="button" onClick={() => navigate('/profile')} className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                Hủy
                            </button>
                            <button type="submit" className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                Lưu thay đổi
                            </button>
                        </div>
                    </div>
                </Card>

                <FormSection title="Thông tin cơ bản">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormInput label="Họ và tên" id="fullName" value={formData.fullName} onChange={handleChange} required />
                        <FormInput label="Giới tính" id="gender" value={formData.gender} onChange={handleChange} isSelect options={['Nam', 'Nữ', 'Khác']} />
                        <FormInput label="Ngày sinh" id="dob" value={formData.dob} onChange={handleChange} type="date" />
                    </div>
                </FormSection>

                <FormSection title="Thông tin liên hệ">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormInput label="Số điện thoại" id="phone" value={formData.phone} onChange={handleChange} type="tel" required />
                        <FormInput label="Email công việc" id="workEmail" value={formData.workEmail} onChange={handleChange} type="email" required disabled />
                        <FormInput label="Email cá nhân" id="personalEmail" value={formData.personalEmail} onChange={handleChange} type="email" />
                    </div>
                </FormSection>

                <FormSection title="Thông tin công việc">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormInput label="Mã nhân viên" id="employeeCode" value={formData.employeeCode} onChange={handleChange} disabled />
                        <FormInput label="Phòng ban" id="department" value={formData.department} onChange={handleChange} disabled />
                        <FormInput label="Khu vực" id="region" value={formData.region} onChange={handleChange} disabled />
                        <FormInput label="Cấp bậc" id="level" value={formData.level} onChange={handleChange} disabled />
                     </div>
                </FormSection>

                <FormSection title="Địa chỉ">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormInput label="Tỉnh/Thành phố" id="address.province" value={formData.address.province} onChange={handleChange} />
                         <FormInput label="Quận/Huyện" id="address.district" value={formData.address.district} onChange={handleChange} />
                         <FormInput label="Phường/Xã" id="address.ward" value={formData.address.ward} onChange={handleChange} />
                         <FormInput label="Địa chỉ chi tiết" id="address.street" value={formData.address.street} onChange={handleChange} />
                    </div>
                </FormSection>

                <Card>
                    <div className="flex justify-between items-center">
                        <p className="font-semibold text-gray-700">Trạng thái tài khoản</p>
                        {/* FIX: Use Status enum members for type compatibility with StatusChip props. */}
                        <StatusChip status={formData.status === 'Active' ? Status.Active : Status.Issue} />
                    </div>
                </Card>
            </form>

            <ConfirmSaveModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmSave}
            />
        </>
    );
};

export default ProfileInfoPage;
