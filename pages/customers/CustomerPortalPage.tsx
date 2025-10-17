import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import { MOCK_PENDING_CUSTOMERS, MOCK_PENDING_DISTRIBUTORS } from '../../constants';
import { Status } from '../../types';

const CustomerPortalPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('customers');

    const customerStats = {
        pending: MOCK_PENDING_CUSTOMERS.filter(c => c.status === Status.Pending).length,
        approved: MOCK_PENDING_CUSTOMERS.filter(c => c.status === Status.Approved).length,
    };

    const distributorStats = {
        pending: MOCK_PENDING_DISTRIBUTORS.filter(d => d.status === Status.Pending).length,
        approved: MOCK_PENDING_DISTRIBUTORS.filter(d => d.status === Status.Approved).length,
    };

    return (
        <div className="space-y-6">
            <Card>
                <h2 className="text-2xl font-bold text-navy-blue">Quản lý Khách hàng & NPP</h2>
                <div className="border-b border-gray-200 mt-4">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('customers')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'customers'
                                ? 'border-navy-blue text-navy-blue'
                                : 'border-transparent text-gray-500 hover:border-gray-300'
                            }`}
                        >
                            Khách hàng (Điểm bán)
                        </button>
                        <button
                            onClick={() => setActiveTab('distributors')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                                activeTab === 'distributors'
                                ? 'border-navy-blue text-navy-blue'
                                : 'border-transparent text-gray-500 hover:border-gray-300'
                            }`}
                        >
                            Nhà phân phối (NPP)
                        </button>
                    </nav>
                </div>
            </Card>

            {activeTab === 'customers' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Card>
                            <h4 className="text-sm font-medium text-gray-500">Khách hàng chờ duyệt</h4>
                            <p className="text-3xl font-bold text-navy-blue mt-2">{customerStats.pending}</p>
                        </Card>
                        <Card>
                            <h4 className="text-sm font-medium text-gray-500">Khách hàng đã duyệt</h4>
                            <p className="text-3xl font-bold text-navy-blue mt-2">{customerStats.approved}</p>
                        </Card>
                    </div>
                    <Card title="Tác vụ nhanh">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/customers/pending" className="flex-1 text-center px-4 py-3 bg-light-gray text-navy-blue font-semibold rounded-lg hover:bg-gray-200">
                                Xem danh sách chờ duyệt
                            </Link>
                             <input type="text" placeholder="Tìm kiếm khách hàng..." className="flex-1 px-4 py-3 border border-gray-300 rounded-lg" />
                        </div>
                    </Card>
                </div>
            )}

            {activeTab === 'distributors' && (
                 <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <Card>
                            <h4 className="text-sm font-medium text-gray-500">NPP chờ duyệt</h4>
                            <p className="text-3xl font-bold text-navy-blue mt-2">{distributorStats.pending}</p>
                        </Card>
                        <Card>
                            <h4 className="text-sm font-medium text-gray-500">NPP đang hoạt động</h4>
                            <p className="text-3xl font-bold text-navy-blue mt-2">{distributorStats.approved}</p>
                        </Card>
                    </div>
                    <Card title="Tác vụ nhanh">
                        <div className="flex flex-col sm:flex-row gap-4">
                           <Link to="/customers/distributors/pending" className="flex-1 text-center px-4 py-3 bg-light-gray text-navy-blue font-semibold rounded-lg hover:bg-gray-200">
                                Xem danh sách NPP chờ duyệt
                            </Link>
                            <input type="text" placeholder="Tìm kiếm NPP..." className="flex-1 px-4 py-3 border border-gray-300 rounded-lg" />
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default CustomerPortalPage;