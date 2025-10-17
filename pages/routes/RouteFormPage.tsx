import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import ConfirmSaveModal from '../../components/modals/ConfirmSaveModal';
import { MOCK_STAFF } from '../../constants';

const RouteFormPage: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        routeCode: '',
        routeName: '',
        staffAssigned: '',
        area: '',
        visitDay: 'Thứ 2',
        frequency: 'Weekly',
        notes: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.routeCode) newErrors.routeCode = 'Mã tuyến là bắt buộc.';
        if (!formData.routeName) newErrors.routeName = 'Tên tuyến là bắt buộc.';
        if (!formData.staffAssigned) newErrors.staffAssigned = 'Nhân viên là bắt buộc.';
        if (!formData.area) newErrors.area = 'Khu vực là bắt buộc.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsConfirmModalOpen(true);
        }
    };
    
    const handleConfirmSave = () => {
        console.log('Saving new route:', formData);
        setIsConfirmModalOpen(false);
        // Add success toast/notification here
        navigate('/routes/list');
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="space-y-6">
                <Card>
                    <div className="flex items-center justify-between">
                         <h2 className="text-2xl font-bold text-navy-blue">Tạo tuyến bán hàng mới</h2>
                         <div className="flex items-center gap-3">
                            <button type="button" onClick={() => navigate('/routes')} className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                Hủy
                            </button>
                            <button type="submit" className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                Lưu tuyến
                            </button>
                        </div>
                    </div>
                </Card>

                <Card title="Thông tin cơ bản">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="routeCode" className="block text-sm font-medium text-gray-700">Mã tuyến</label>
                            <input type="text" name="routeCode" id="routeCode" value={formData.routeCode} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                            {errors.routeCode && <p className="text-sm text-red-500 mt-1">{errors.routeCode}</p>}
                        </div>
                        <div>
                            <label htmlFor="routeName" className="block text-sm font-medium text-gray-700">Tên tuyến</label>
                            <input type="text" name="routeName" id="routeName" value={formData.routeName} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                             {errors.routeName && <p className="text-sm text-red-500 mt-1">{errors.routeName}</p>}
                        </div>
                        <div>
                            <label htmlFor="staffAssigned" className="block text-sm font-medium text-gray-700">Nhân viên phụ trách</label>
                            <select name="staffAssigned" id="staffAssigned" value={formData.staffAssigned} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                <option value="">Chọn nhân viên</option>
                                {MOCK_STAFF.map(staff => <option key={staff.id} value={staff.name}>{staff.name}</option>)}
                            </select>
                            {errors.staffAssigned && <p className="text-sm text-red-500 mt-1">{errors.staffAssigned}</p>}
                        </div>
                        <div>
                            <label htmlFor="area" className="block text-sm font-medium text-gray-700">Khu vực</label>
                            <input type="text" name="area" id="area" value={formData.area} onChange={handleChange} placeholder="VD: Quận 1, TP.HCM" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                             {errors.area && <p className="text-sm text-red-500 mt-1">{errors.area}</p>}
                        </div>
                         <div>
                            <label htmlFor="visitDay" className="block text-sm font-medium text-gray-700">Ngày viếng thăm</label>
                            <select name="visitDay" id="visitDay" value={formData.visitDay} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                {['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'].map(day => <option key={day} value={day}>{day}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="frequency" className="block text-sm font-medium text-gray-700">Tần suất</label>
                            <select name="frequency" id="frequency" value={formData.frequency} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                <option value="Weekly">Hàng tuần</option>
                                <option value="Bi-weekly">2 tuần/lần</option>
                                <option value="Monthly">Hàng tháng</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Ghi chú</label>
                             <textarea name="notes" id="notes" value={formData.notes} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
                        </div>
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

export default RouteFormPage;