
import React, { useState } from 'react';
import Modal from '../Modal';
// FIX: Correct the import to use an existing constant and prepare it for use.
import { MOCK_UNASSIGNED_CUSTOMERS } from '../../constants';
import { RouteCustomer } from '../../types';

interface SelectCustomerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddCustomers: (customers: RouteCustomer[]) => void;
}

const SelectCustomerModal: React.FC<SelectCustomerModalProps> = ({ isOpen, onClose, onAddCustomers }) => {
    const [selectedCustomers, setSelectedCustomers] = useState<RouteCustomer[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSelect = (customer: RouteCustomer) => {
        setSelectedCustomers(prev =>
            prev.find(c => c.id === customer.id)
                ? prev.filter(c => c.id !== customer.id)
                : [...prev, customer]
        );
    };
    
    const handleAdd = () => {
        onAddCustomers(selectedCustomers);
        setSelectedCustomers([]);
        onClose();
    };

    const filteredCustomers = MOCK_UNASSIGNED_CUSTOMERS.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Thêm khách hàng vào tuyến" size="lg">
            <div className="space-y-4">
                <input
                    type="text"
                    placeholder="Tìm kiếm theo tên hoặc mã KH..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="block w-full rounded-md border-gray-300 shadow-sm"
                />
                <div className="max-h-80 overflow-y-auto border rounded-lg">
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-100 sticky top-0">
                            <tr>
                                <th className="py-2 px-3 w-12">Chọn</th>
                                <th className="text-left py-2 px-3 font-medium">Mã KH</th>
                                <th className="text-left py-2 px-3 font-medium">Tên khách hàng</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredCustomers.map(customer => (
                                <tr key={customer.id} className="hover:bg-light-gray">
                                    <td className="py-2 px-3 text-center">
                                        <input
                                            type="checkbox"
                                            checked={selectedCustomers.some(c => c.id === customer.id)}
                                            onChange={() => handleSelect(customer)}
                                            className="rounded border-gray-300 text-navy-blue shadow-sm"
                                        />
                                    </td>
                                    <td className="py-2 px-3">{customer.code}</td>
                                    <td className="py-2 px-3">{customer.name}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-between items-center pt-4">
                    <p className="text-sm text-gray-600">Đã chọn: {selectedCustomers.length}</p>
                    <div className="flex gap-3">
                         <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                            Hủy
                        </button>
                        <button onClick={handleAdd} disabled={selectedCustomers.length === 0} className="px-4 py-2 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 disabled:bg-gray-400">
                            Thêm vào tuyến
                        </button>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default SelectCustomerModal;
