import React from 'react';
import { StaffMember, RouteCustomer } from '../types';

interface MapPlaceholderProps {
    staffMembers?: StaffMember[];
    customers?: RouteCustomer[];
    showPolyline?: boolean;
}

const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ staffMembers, customers, showPolyline = false }) => {
    // A simple hash function to generate deterministic positions for customers
    const getPosition = (id: number) => {
        const x = (id * 137) % 80 + 10; // % range + offset
        const y = (id * 251) % 70 + 15;
        return { top: `${y}%`, left: `${x}%` };
    };

    return (
        <div className="relative w-full h-96 bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
            <img src="https://www.openstreetmap.org/assets/map-placeholder-1c201639f7831f4a133b30de8845a05b223b5d27b1406ef249a5e8083654b5e9.png" alt="Map background" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center bg-white/70 backdrop-blur-sm p-4 rounded-lg">
                    <h3 className="text-lg font-bold text-navy-blue">Bản đồ tương tác</h3>
                    <p className="text-gray-600">Vị trí sẽ được hiển thị tại đây.</p>
                </div>
            </div>
            {/* Render staff members if provided */}
            {staffMembers && staffMembers.map((staff, index) => {
                const positions = [
                    { top: '20%', left: '30%' },
                    { top: '50%', left: '60%' },
                    { top: '70%', left: '25%' },
                    { top: '35%', left: '75%' },
                ];
                const pos = positions[index % positions.length];
                 const color = staff.status === 'Active' ? 'bg-status-green' : staff.status === 'In Progress' ? 'bg-status-yellow' : 'bg-status-red';
                return (
                     <div key={`staff-${staff.id}`} className="absolute group" style={{ top: pos.top, left: pos.left }}>
                        <div className={`w-4 h-4 rounded-full ${color} border-2 border-white shadow-lg`}></div>
                        <div className="absolute bottom-full mb-2 w-max bg-white p-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            <p className="font-bold text-sm text-navy-blue">{staff.name}</p>
                            <p className="text-xs text-gray-600">{staff.location}</p>
                        </div>
                    </div>
                )
            })}
             {/* Render customers if provided */}
            {customers && customers.map((customer, index) => {
                const pos = getPosition(customer.id);
                return (
                     <div key={`cust-${customer.id}`} className="absolute group" style={{ top: pos.top, left: pos.left }}>
                        <div className="w-4 h-4 rounded-full bg-navy-blue border-2 border-white shadow-lg flex items-center justify-center text-white text-[8px] font-bold">{index + 1}</div>
                        <div className="absolute bottom-full mb-2 w-max bg-white p-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            <p className="font-bold text-sm text-navy-blue">{customer.name}</p>
                            <p className="text-xs text-gray-600">{customer.address}</p>
                        </div>
                    </div>
                )
            })}
             {/* Render polyline if enabled and customers are available */}
            {showPolyline && customers && customers.length > 1 && (
                <svg className="absolute top-0 left-0 w-full h-full overflow-visible" style={{ pointerEvents: 'none' }}>
                    <polyline
                        points={customers.map(c => {
                            const pos = getPosition(c.id);
                            return `${parseFloat(pos.left) / 100 * 100}%,${parseFloat(pos.top) / 100 * 100}%` // This needs adjustment based on actual pixel values
                        }).join(' ')}
                        fill="none"
                        stroke="#00AEEF"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        // This is a mock polyline. Real implementation would convert lat/lng to pixel coords.
                    />
                     Sorry, your browser does not support inline SVG.
                </svg>
            )}
        </div>
    );
};

export default MapPlaceholder;