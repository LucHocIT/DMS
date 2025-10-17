import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/Card';
import { MOCK_ROUTES, MOCK_STAFF } from '../../constants';
import { SalesRoute, RouteCustomer } from '../../types';
import SelectCustomerModal from '../../components/modals/SelectCustomerModal';
import ConfirmSaveModal from '../../components/modals/ConfirmSaveModal';

const RouteEditPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    
    const [route, setRoute] = useState<SalesRoute | null>(null);
    const [customers, setCustomers] = useState<RouteCustomer[]>([]);
    const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    useEffect(() => {
        const foundRoute = MOCK_ROUTES.find(r => r.id === id);
        if (foundRoute) {
            setRoute(foundRoute);
            setCustomers(foundRoute.customers.sort((a, b) => a.orderIndex - b.orderIndex));
        } else {
            // Handle route not found, maybe redirect
            navigate('/routes/list');
        }
    }, [id, navigate]);

    const handleAddCustomers = (newCustomers: RouteCustomer[]) => {
        const updatedCustomers = [...customers];
        let maxIndex = customers.length > 0 ? Math.max(...customers.map(c => c.orderIndex)) : 0;
        newCustomers.forEach(nc => {
            if (!customers.find(c => c.id === nc.id)) {
                updatedCustomers.push({ ...nc, orderIndex: ++maxIndex });
            }
        });
        setCustomers(updatedCustomers);
    };

    const handleRemoveCustomer = (customerId: number) => {
        setCustomers(customers.filter(c => c.id !== customerId));
    };

    const handleSaveChanges = () => {
        setIsConfirmModalOpen(true);
    };

    const handleConfirmSave = () => {
        console.log("Saving changes for route:", route?.id, { ...route, customers });
        setIsConfirmModalOpen(false);
        // Add success toast/notification here
        navigate('/routes/list');
    };

    if (!route) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <div className="space-y-6">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                             <h2 className="text-2xl font-bold text-navy-blue">Chỉnh sửa tuyến: {route.name}</h2>
                             <p className="text-gray-500">Sắp xếp thứ tự và quản lý khách hàng trong tuyến.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button type="button" onClick={() => navigate('/routes/list')} className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                                Hủy
                            </button>
                            <button type="button" onClick={handleSaveChanges} className="px-4 py-2 text-sm bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90">
                                Lưu thay đổi
                            </button>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <Card title={`Khách hàng trong tuyến (${customers.length})`} actions={
                            <button onClick={() => setIsCustomerModalOpen(true)} className="px-3 py-1.5 text-sm bg-aqua-blue text-white rounded-md hover:bg-aqua-blue/90">
                                Thêm khách hàng
                            </button>
                        }>
                            <p className="text-sm text-gray-500 mb-4">Kéo thả để thay đổi thứ tự viếng thăm.</p>
                            <div className="overflow-x-auto">
                               <table className="min-w-full bg-white">
                                    <thead className="bg-light-gray">
                                        <tr>
                                            <th className="w-10"></th>
                                            <th className="text-left py-3 px-4 font-semibold text-sm">STT</th>
                                            <th className="text-left py-3 px-4 font-semibold text-sm">Mã KH</th>
                                            <th className="text-left py-3 px-4 font-semibold text-sm">Tên khách hàng</th>
                                            <th className="w-20"></th>
                                        </tr>
                                    </thead>
                                    {/* Mock Drag and Drop */}
                                    <tbody>
                                        {customers.map((customer, index) => (
                                            <tr key={customer.id} className="border-b group cursor-grab">
                                                <td className="py-3 px-4 text-center text-gray-400">⠿</td>
                                                <td className="py-3 px-4">{index + 1}</td>
                                                <td className="py-3 px-4">{customer.code}</td>
                                                <td className="py-3 px-4">{customer.name}</td>
                                                <td className="py-3 px-4">
                                                    <button onClick={() => handleRemoveCustomer(customer.id)} className="text-red-500 opacity-0 group-hover:opacity-100">Xóa</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                               </table>
                            </div>
                        </Card>
                    </div>

                    <div className="lg:col-span-1">
                        <Card title="Cài đặt tuyến">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Nhân viên phụ trách</label>
                                    <select value={route.staffAssigned} onChange={(e) => setRoute({...route, staffAssigned: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                         {MOCK_STAFF.map(staff => <option key={staff.id} value={staff.name}>{staff.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Tên tuyến</label>
                                    <input type="text" value={route.name} onChange={(e) => setRoute({...route, name: e.target.value})} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
            <SelectCustomerModal 
                isOpen={isCustomerModalOpen} 
                onClose={() => setIsCustomerModalOpen(false)} 
                onAddCustomers={handleAddCustomers}
            />
             <ConfirmSaveModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmSave}
            />
        </>
    );
};

export default RouteEditPage;