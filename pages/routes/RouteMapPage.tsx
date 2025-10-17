import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Card from '../../components/Card';
import MapPlaceholder from '../../components/MapPlaceholder';
import { MOCK_ROUTES } from '../../constants';
import { SalesRoute } from '../../types';

const RouteMapPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [route, setRoute] = useState<SalesRoute | null>(null);

    useEffect(() => {
        const foundRoute = MOCK_ROUTES.find(r => r.id === id);
        if (foundRoute) {
            setRoute(foundRoute);
        } else {
            navigate('/routes/list');
        }
    }, [id, navigate]);

    if (!route) {
        return <div>Loading map...</div>;
    }

    return (
        <div className="space-y-6">
            <Card>
                 <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-navy-blue">Bản đồ tuyến: {route.name}</h2>
                        <p className="text-gray-500">Nhân viên phụ trách: {route.staffAssigned}</p>
                    </div>
                    <Link to="/routes/list">
                        <button className="px-4 py-2 text-sm bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                            &larr; Quay lại danh sách
                        </button>
                    </Link>
                </div>
            </Card>
            <Card>
                <MapPlaceholder customers={route.customers} showPolyline={true} />
            </Card>
            <Card title="Danh sách khách hàng theo thứ tự">
                 <div className="overflow-x-auto">
                    <table className="min-w-full bg-white text-sm">
                        <thead className="bg-light-gray">
                            <tr>
                                <th className="text-left p-2">STT</th>
                                <th className="text-left p-2">Mã KH</th>
                                <th className="text-left p-2">Tên khách hàng</th>
                                <th className="text-left p-2">Địa chỉ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {route.customers.map((c, index) => (
                                <tr key={c.id} className="border-b">
                                    <td className="p-2 font-semibold">{index + 1}</td>
                                    <td className="p-2">{c.code}</td>
                                    <td className="p-2">{c.name}</td>
                                    <td className="p-2">{c.address}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default RouteMapPage;