import React from 'react';
import type { KPI, StaffMember, CustomerVisit, SubmittedPhoto, ReportedIssue, SalesRoute, ProfileKPI, UserProfile, PortalKPI, KpiSummaryData, SalesReportData, CoverageReportData, RouteKPI, RouteCustomer, PendingCustomer, PendingDistributor, CustomerStatus, MonitorStaffSummary, MonitorVisit, MonitorPhoto, MonitorIssue, DashboardKpi, DashboardStaffActivity, DashboardAlert, SparklineData } from './types';
import { Status } from './types';

// SVG Icons as JSX for reusability
export const ICONS = {
  dashboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  monitoring: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  customers: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  routes: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>,
  reports: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  profile: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  logout: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>,
  loginCount: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>,
  lastAccess: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  mostUsed: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
};

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: ICONS.dashboard },
  { href: '/monitor', label: 'Giám sát', icon: ICONS.monitoring },
  { href: '/customers', label: 'Khách hàng & NPP', icon: ICONS.customers },
  { href: '/routes', label: 'Quản lý tuyến', icon: ICONS.routes },
  { href: '/reports', label: 'Báo cáo & KPI', icon: ICONS.reports },
  { href: '/profile', label: 'Hồ sơ', icon: ICONS.profile },
];

export const MOCK_KPIS: KPI[] = [
  { title: 'Total Sales (Month)', value: '1,250,000,000 VND', change: '+5.2%', changeType: 'increase' },
  { title: 'Active Staff', value: '8/10', change: '2 inactive', changeType: 'decrease' },
  { title: 'Visits Today', value: '124/150', change: '82%', changeType: 'increase' },
  { title: 'New Customers', value: '12', change: '+2 this week', changeType: 'increase' },
];

export const MOCK_STAFF: StaffMember[] = [
  { id: 1, name: 'Nguyễn Văn A', lastSeen: '5 mins ago', location: 'District 1, HCMC', status: Status.Active, avatar: `https://picsum.photos/seed/1/40/40` },
  { id: 2, name: 'Trần Thị B', lastSeen: '15 mins ago', location: 'District 3, HCMC', status: Status.InProgress, avatar: `https://picsum.photos/seed/2/40/40` },
  { id: 3, name: 'Lê Văn C', lastSeen: '1 hour ago', location: 'District 7, HCMC', status: Status.Active, avatar: `https://picsum.photos/seed/3/40/40` },
  { id: 4, name: 'Phạm Thị D', lastSeen: '3 hours ago', location: 'Go Vap District, HCMC', status: Status.Issue, avatar: `https://picsum.photos/seed/4/40/40` },
];

export const MOCK_VISITS: CustomerVisit[] = [
    { id: 1, staffName: 'Nguyễn Văn A', customerName: 'Tạp hóa An An', distributor: 'NPP ABC', visitTime: '09:15 AM', status: Status.InProgress },
    { id: 2, staffName: 'Trần Thị B', customerName: 'Siêu thị Mini Mart', distributor: 'NPP XYZ', visitTime: '10:30 AM', status: Status.Active },
    { id: 3, staffName: 'Lê Văn C', customerName: 'Cửa hàng tiện lợi 24/7', distributor: 'NPP ABC', visitTime: '11:00 AM', status: Status.Issue },
];

export const MOCK_PHOTOS: SubmittedPhoto[] = [
    { id: 1, imageUrl: `https://picsum.photos/seed/101/300/200`, staffName: 'Nguyễn Văn A', customerName: 'Tạp hóa An An', timestamp: '2023-10-27 09:20 AM' },
    { id: 2, imageUrl: `https://picsum.photos/seed/102/300/200`, staffName: 'Trần Thị B', customerName: 'Siêu thị Mini Mart', timestamp: '2023-10-27 10:35 AM' },
    { id: 3, imageUrl: `https://picsum.photos/seed/103/300/200`, staffName: 'Lê Văn C', customerName: 'Cửa hàng tiện lợi 24/7', timestamp: '2023-10-27 11:05 AM' },
];

export const MOCK_ISSUES: ReportedIssue[] = [
    { id: 1, issue: 'Out of stock: Product X', staffName: 'Lê Văn C', customerName: 'Cửa hàng tiện lợi 24/7', timestamp: '2023-10-27 11:02 AM', status: 'Open' },
    { id: 2, issue: 'Incorrect pricing on shelf', staffName: 'Nguyễn Văn A', customerName: 'Tạp hóa An An', timestamp: '2023-10-27 09:18 AM', status: 'Resolved' },
];

// --- CUSTOMER & DISTRIBUTOR MANAGEMENT MOCKS ---

export const MOCK_PENDING_CUSTOMERS: PendingCustomer[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    code: `KH${(1001 + i).toString()}`,
    name: `Tạp hóa ${['An Khang', 'Bình Minh', 'Tài Lộc', 'Phát Đạt', 'Thịnh Vượng', 'Như Ý'][i % 6]} ${i + 1}`,
    ownerRep: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'][i % 4],
    createdDate: `2023-11-${(10 + i).toString().padStart(2, '0')}`,
    area: ['Quận 1', 'Quận 3', 'Gò Vấp', 'Quận 7', 'Bình Thạnh'][i % 5],
    status: ([Status.Pending, Status.Approved, Status.Rejected] as const)[i % 3],
    phone: `090${(1234567 + i).toString()}`,
    email: `customer${i + 1}@example.com`,
    address: `${i + 10} Đường số ${i % 5 + 1}, Phường ${i % 10 + 1}, ${['Quận 1', 'Quận 3', 'Gò Vấp', 'Quận 7', 'Bình Thạnh'][i % 5]}`,
    gps: { lat: 10.7769 + (i * 0.001), lng: 106.7008 + (i * 0.001) },
    photos: [
        { id: 1, url: `https://picsum.photos/seed/${i + 1}-front/800/600`, type: 'Front', description: 'Ảnh mặt tiền' },
        { id: 2, url: `https://picsum.photos/seed/${i + 1}-signage/800/600`, type: 'Signage', description: 'Ảnh bảng hiệu' },
        { id: 3, url: `https://picsum.photos/seed/${i + 1}-display/800/600`, type: 'Display', description: 'Ảnh quầy kệ' },
    ]
}));

export const MOCK_PENDING_DISTRIBUTORS: PendingDistributor[] = [
    {
        id: 1,
        code: 'NPP001',
        name: 'Nhà phân phối An Thịnh',
        ownerRep: 'Nguyễn Văn A',
        createdDate: '2023-11-05',
        area: 'Quận 1',
        status: Status.Pending,
        taxId: '0312345678',
        license: 'GPKD-12345',
        representative: 'Ông Trần Văn An',
        address: '123 Kho B, Khu công nghiệp Tân Tạo, Bình Tân',
        gps: { lat: 10.7488, lng: 106.6027 },
        evidencePhotos: [
            { id: 1, url: `https://picsum.photos/seed/npp1-office/800/600`, type: 'Office', description: 'Văn phòng NPP' },
            { id: 2, url: `https://picsum.photos/seed/npp1-warehouse/800/600`, type: 'Warehouse', description: 'Kho hàng NPP' },
            { id: 3, url: `https://picsum.photos/seed/npp1-legal/800/600`, type: 'Legal', description: 'Giấy phép kinh doanh' },
        ]
    },
];

// --- ROUTE MANAGEMENT MOCKS ---

const ROUTE_CUSTOMERS_1: RouteCustomer[] = [
    { id: 1, code: 'KH001', name: 'Tạp hóa An An', address: '123 Lê Lợi, Q.1', owner: 'Nguyễn Văn A', orderIndex: 1, location: { lat: 10.7769, lng: 106.7008 } },
    { id: 2, code: 'KH002', name: 'Cửa hàng tiện lợi B&B', address: '45 Phạm Ngũ Lão, Q.1', owner: 'Nguyễn Văn A', orderIndex: 2, location: { lat: 10.7694, lng: 106.6923 } },
    { id: 3, code: 'KH003', name: 'Mini Mart Cát Tường', address: '89 Nguyễn Huệ, Q.1', owner: 'Nguyễn Văn A', orderIndex: 3, location: { lat: 10.7756, lng: 106.7022 } },
];

export const MOCK_ROUTES: SalesRoute[] = [
    { id: 'RT001', name: 'Tuyến Quận 1 - Sáng T2', staffAssigned: 'Nguyễn Văn A', totalCustomers: 15, frequency: 'Weekly', lastUpdated: '2023-10-26', area: 'Quận 1', visitDay: 'Thứ 2', status: 'Active', customers: ROUTE_CUSTOMERS_1 },
    { id: 'RT002', name: 'Tuyến Quận 3 - Chiều T2', staffAssigned: 'Trần Thị B', totalCustomers: 12, frequency: 'Weekly', lastUpdated: '2023-10-25', area: 'Quận 3', visitDay: 'Thứ 2', status: 'Active', customers: [] },
    { id: 'RT003', name: 'Tuyến Gò Vấp - Sáng T3', staffAssigned: 'Phạm Thị D', totalCustomers: 20, frequency: 'Bi-weekly', lastUpdated: '2023-10-27', area: 'Gò Vấp', visitDay: 'Thứ 3', status: 'Locked', customers: [] },
];

export const MOCK_ROUTE_KPIS: RouteKPI[] = [
    { title: 'Tổng số tuyến', value: '3' },
    { title: 'Tuyến hoạt động', value: '2' },
    { title: 'Tổng số khách hàng', value: '47' },
];

const allRouteCustomerIds = new Set(MOCK_ROUTES.flatMap(r => r.customers.map(c => c.id)));
export const MOCK_UNASSIGNED_CUSTOMERS: RouteCustomer[] = MOCK_PENDING_CUSTOMERS
    .filter(c => !allRouteCustomerIds.has(c.id))
    .slice(0, 15)
    .map((c) => ({
    id: c.id,
    code: c.code,
    name: c.name,
    address: c.address,
    owner: c.ownerRep,
    orderIndex: 0, 
    location: c.gps,
}));


// --- STAFF MONITORING MOCKS ---

export const MOCK_MONITOR_STAFF_SUMMARY: MonitorStaffSummary[] = [
    { id: 1, name: 'Nguyễn Văn A', avatar: `https://picsum.photos/seed/1/40/40`, route: 'Tuyến Quận 1', checkIn: '08:05', checkOut: null, customersVisited: 5, totalCustomers: 15, kpiPercentage: 95, location: { lat: 10.7769, lng: 106.7008 }, status: 'Active', area: 'Quận 1', lastUpdate: '2 phút trước' },
    { id: 2, name: 'Trần Thị B', avatar: `https://picsum.photos/seed/2/40/40`, route: 'Tuyến Quận 3', checkIn: '08:15', checkOut: null, customersVisited: 3, totalCustomers: 12, kpiPercentage: 88, location: { lat: 10.7811, lng: 106.6949 }, status: 'Active', area: 'Quận 3', lastUpdate: '5 phút trước' },
    { id: 3, name: 'Lê Văn C', avatar: `https://picsum.photos/seed/3/40/40`, route: 'Tuyến Quận 7', checkIn: '09:00', checkOut: null, customersVisited: 1, totalCustomers: 18, kpiPercentage: 75, location: { lat: 10.7293, lng: 106.7021 }, status: 'Idle', area: 'Quận 7', lastUpdate: '30 phút trước' },
    { id: 4, name: 'Phạm Thị D', avatar: `https://picsum.photos/seed/4/40/40`, route: 'Tuyến Gò Vấp', checkIn: null, checkOut: null, customersVisited: 0, totalCustomers: 20, kpiPercentage: 0, location: { lat: 10.8231, lng: 106.6667 }, status: 'Not Checked-in', area: 'Gò Vấp', lastUpdate: 'Hôm qua' },
];

export const MOCK_MONITOR_PHOTOS: MonitorPhoto[] = [
    { id: 1, url: 'https://picsum.photos/seed/mp1/400/300', type: 'Storefront', description: 'Ảnh mặt tiền', staffName: 'Nguyễn Văn A', customerName: 'Tạp hóa An An', timestamp: '10:15 28/11/2023' },
    { id: 2, url: 'https://picsum.photos/seed/mp2/400/300', type: 'Display', description: 'Ảnh trưng bày', staffName: 'Nguyễn Văn A', customerName: 'Tạp hóa An An', timestamp: '10:16 28/11/2023' },
    { id: 3, url: 'https://picsum.photos/seed/mp3/400/300', type: 'Signage', description: 'Ảnh bảng hiệu', staffName: 'Trần Thị B', customerName: 'Siêu thị Mini Mart', timestamp: '11:30 28/11/2023' },
    { id: 4, url: 'https://picsum.photos/seed/mp4/400/300', type: 'Storefront', description: 'Ảnh mặt tiền', staffName: 'Lê Văn C', customerName: 'Cửa hàng tiện lợi 24/7', timestamp: '13:45 28/11/2023' },
];

export const MOCK_MONITOR_VISITS: MonitorVisit[] = [
    { id: 1, staffName: 'Nguyễn Văn A', staffAvatar: `https://picsum.photos/seed/1/40/40`, customerName: 'Tạp hóa An An', customerCode: 'KH001', customerAddress: '123 Lê Lợi, Q.1', checkInTime: '10:15', checkOutTime: '10:35', duration: '20 phút', hasOrder: true, isOnRoute: true, orderAmount: 1250000, photos: MOCK_MONITOR_PHOTOS.slice(0, 2) },
    { id: 2, staffName: 'Trần Thị B', staffAvatar: `https://picsum.photos/seed/2/40/40`, customerName: 'Siêu thị Mini Mart', customerCode: 'KH004', customerAddress: '22 Võ Văn Tần, Q.3', checkInTime: '11:30', checkOutTime: '11:55', duration: '25 phút', hasOrder: false, isOnRoute: true, orderAmount: null, photos: MOCK_MONITOR_PHOTOS.slice(2, 3) },
    { id: 3, staffName: 'Nguyễn Văn A', staffAvatar: `https://picsum.photos/seed/1/40/40`, customerName: 'Mini Mart Cát Tường', customerCode: 'KH003', customerAddress: '89 Nguyễn Huệ, Q.1', checkInTime: '11:00', checkOutTime: '11:15', duration: '15 phút', hasOrder: true, isOnRoute: false, orderAmount: 800000, photos: [] },
    { id: 4, staffName: 'Lê Văn C', staffAvatar: `https://picsum.photos/seed/3/40/40`, customerName: 'Cửa hàng tiện lợi 24/7', customerCode: 'KH008', customerAddress: '50 Nguyễn Thị Thập, Q.7', checkInTime: '13:45', checkOutTime: '14:00', duration: '15 phút', hasOrder: true, isOnRoute: true, orderAmount: 2100000, photos: MOCK_MONITOR_PHOTOS.slice(3, 4) },
];

export const MOCK_MONITOR_ISSUES: MonitorIssue[] = [
    { id: 'IS001', staffName: 'Lê Văn C', area: 'Quận 7', description: 'Khách hàng báo hết sản phẩm X, cần giao gấp.', timestamp: '2023-11-28 13:50', status: 'New', photoUrl: 'https://picsum.photos/seed/is1/400/300', location: { lat: 10.7293, lng: 106.7021 } },
    { id: 'IS002', staffName: 'Nguyễn Văn A', area: 'Quận 1', description: 'Sai giá trên quầy kệ, đã chỉnh sửa.', timestamp: '2023-11-28 10:20', status: 'Closed' },
    { id: 'IS003', staffName: 'Trần Thị B', area: 'Quận 3', description: 'Đối thủ cạnh tranh đang có chương trình khuyến mãi lớn.', timestamp: '2023-11-27 15:00', status: 'In-progress' },
];


export const MOCK_SALES_DATA = [
    { name: 'Week 1', sales: 4000 },
    { name: 'Week 2', sales: 3000 },
    { name: 'Week 3', sales: 2000 },
    { name: 'Week 4', sales: 2780 },
    { name: 'Week 5', sales: 1890 },
    { name: 'Week 6', sales: 2390 },
    { name: 'Week 7', sales: 3490 },
];

export const MOCK_COVERAGE_DATA = [
    { name: 'Visited', value: 400 },
    { name: 'Not Visited', value: 100 },
];

export const MOCK_PROFILE_KPIS: ProfileKPI[] = [
    { label: 'Số lần đăng nhập', value: '128', icon: ICONS.loginCount },
    { label: 'Lần truy cập cuối', value: '28/10/2023 09:15', icon: ICONS.lastAccess },
    { label: 'Tính năng hay dùng', value: 'Giám sát', icon: ICONS.mostUsed },
];

export const MOCK_USER_PROFILE: UserProfile = {
    fullName: 'Nguyễn Minh',
    position: 'Sales Supervisor',
    role: 'GSBH',
    employeeCode: 'NV00123',
    region: 'TP. Hồ Chí Minh',
    gender: 'Nam',
    dob: '1990-05-15',
    phone: '0901234567',
    workEmail: 'nguyen.minh@dms.com',
    personalEmail: 'minh.nguyen@email.com',
    department: 'Kinh doanh',
    level: 'Supervisor',
    address: {
        province: 'TP. Hồ Chí Minh',
        district: 'Quận 1',
        ward: 'Phường Bến Nghé',
        street: '123 Đường Lê Lợi'
    },
    status: 'Active',
    avatarUrl: 'https://picsum.photos/seed/user/120/120'
};

// --- REPORTING MODULE MOCKS ---

export const MOCK_PORTAL_KPIS: PortalKPI[] = [
    { title: 'Total Sales', value: '1.25B VND', trend: '+5.2%', data: [{ name: 'W1', value: 20 }, { name: 'W2', value: 40 }, { name: 'W3', value: 30 }, { name: 'W4', value: 50 }] },
    { title: 'Coverage %', value: '82.5%', trend: '+1.5%', data: [{ name: 'W1', value: 40 }, { name: 'W2', value: 30 }, { name: 'W3', value: 50 }, { name: 'W4', value: 45 }] },
    { title: 'Avg KPI %', value: '98.7%', trend: '-0.5%', data: [{ name: 'W1', value: 50 }, { name: 'W2', value: 40 }, { name: 'W3', value: 60 }, { name: 'W4', value: 55 }] },
    { title: 'Top Performer', value: 'Nguyễn Văn A', trend: '115% KPI', data: [{ name: 'W1', value: 20 }, { name: 'W2', value: 30 }, { name: 'W3', value: 25 }, { name: 'W4', value: 40 }] },
];

const kpiDetails = {
    sales: { label: 'Sales', value: 110 },
    visits: { label: 'Visits', value: 98 },
    newCustomers: { label: 'New Customers', value: 100 },
    orders: { label: 'Orders', value: 102 },
};

export const MOCK_KPI_SUMMARY_DATA: KpiSummaryData[] = [
    { id: 1, staff: { name: 'Nguyễn Văn A', avatar: `https://picsum.photos/seed/1/40/40` }, sales: 55000000, newCustomers: 5, orders: 112, visits: 147, revenue: 580000000, target: 500000000, kpis: Object.values(kpiDetails) },
    { id: 2, staff: { name: 'Trần Thị B', avatar: `https://picsum.photos/seed/2/40/40` }, sales: 48000000, newCustomers: 3, orders: 98, visits: 121, revenue: 495000000, target: 500000000, kpis: [{...kpiDetails.sales, value: 105}, {...kpiDetails.visits, value: 85}, {...kpiDetails.newCustomers, value: 80}, {...kpiDetails.orders, value: 95}] },
];

export const MOCK_SALES_REPORT_DATA: SalesReportData[] = [
    { id: 1, staff: 'Nguyễn Văn A', orders: 112, revenue: 580000000, quantity: 2300, avgOrderValue: 5178571 },
    { id: 2, staff: 'Trần Thị B', orders: 98, revenue: 495000000, quantity: 1980, avgOrderValue: 5051020 },
];

export const MOCK_COVERAGE_REPORT_DATA: CoverageReportData[] = [
    { id: 1, staff: 'Nguyễn Văn A', customersVisited: 147, withOrders: 112 },
    { id: 2, staff: 'Trần Thị B', customersVisited: 121, withOrders: 98 },
];


// --- NEW DASHBOARD MOCKS ---

const generateSparkline = (): SparklineData[] => Array.from({ length: 7 }, (_, i) => ({ name: `D${i+1}`, value: Math.floor(Math.random() * 50) + 20 }));

export const MOCK_DASHBOARD_KPIS: DashboardKpi[] = [
    { id: 'revenue', title: 'Doanh thu tháng', value: '1.25B ₫', change: '+5.2%', changeType: 'increase', sparklineData: generateSparkline() },
    { id: 'kpi', title: 'KPI trung bình', value: '98.7%', change: '-0.5%', changeType: 'decrease', sparklineData: [], progress: 98.7 },
    { id: 'visits', title: 'Khách hàng đã thăm', value: '124/150', change: '82%', changeType: 'increase', sparklineData: generateSparkline() },
    { id: 'coverage', title: 'Độ phủ đơn hàng', value: '75%', change: '+1.5%', changeType: 'increase', sparklineData: generateSparkline() },
];

export const MOCK_DASHBOARD_STAFF_ACTIVITY: DashboardStaffActivity[] = [
    { id: 1, name: 'Nguyễn Văn A', area: 'Quận 1', checkIn: '08:05', route: 'Tuyến Quận 1', kpi: 105, avatar: `https://picsum.photos/seed/1/40/40`, status: Status.Active, location: { lat: 10.7769, lng: 106.7008 } },
    { id: 2, name: 'Trần Thị B', area: 'Quận 3', checkIn: '08:15', route: 'Tuyến Quận 3', kpi: 98, avatar: `https://picsum.photos/seed/2/40/40`, status: Status.Active, location: { lat: 10.7811, lng: 106.6949 } },
    { id: 3, name: 'Lê Văn C', area: 'Quận 7', checkIn: '09:00', route: 'Tuyến Quận 7', kpi: 85, avatar: `https://picsum.photos/seed/3/40/40`, status: Status.InProgress, location: { lat: 10.7293, lng: 106.7021 } },
    { id: 4, name: 'Phạm Thị D', area: 'Gò Vấp', checkIn: null, route: 'Tuyến Gò Vấp', kpi: 0, avatar: `https://picsum.photos/seed/4/40/40`, status: Status.Issue, location: { lat: 10.8231, lng: 106.6667 } },
];

export const MOCK_DASHBOARD_ALERTS: DashboardAlert[] = [
    { id: 'A01', severity: 'urgent', message: 'NV Lê Văn C đã off-route 30 phút.', timestamp: '10:45 AM', details: 'Nhân viên Lê Văn C đã di chuyển ra khỏi tuyến đường được chỉ định tại khu vực Quận 7. Lần cuối ghi nhận trong tuyến lúc 10:15 AM.' },
    { id: 'A02', severity: 'attention', message: 'NV Phạm Thị D chưa check-in.', timestamp: '09:30 AM', details: 'Nhân viên Phạm Thị D chưa thực hiện check-in bắt đầu ngày làm việc. Thời gian dự kiến check-in là 08:30 AM.' },
    { id: 'A03', severity: 'ok', message: 'Tuyến Quận 1 hoàn thành 100% chỉ tiêu.', timestamp: '08:15 AM', details: 'Toàn bộ nhân viên trên Tuyến Quận 1 đã hoàn thành và vượt chỉ tiêu KPI ngày hôm qua.' },
    { id: 'A04', severity: 'attention', message: '5 khách hàng chưa được viếng thăm trên Tuyến Gò Vấp.', timestamp: 'Hôm qua', details: 'Có 5 khách hàng trên tuyến Gò Vấp chưa được viếng thăm trong ngày hôm qua. Cần kiểm tra và lên kế hoạch bù.' },
];

export const QUICK_ACTION_LINKS = [
    { label: 'Giám sát NV', path: '/monitor/staff-location', icon: ICONS.monitoring },
    { label: 'Báo cáo & KPI', path: '/reports/kpi-summary', icon: ICONS.reports },
    { label: 'Quản lý Tuyến', path: '/routes/list', icon: ICONS.routes },
    { label: 'Duyệt KH mới', path: '/customers/pending', icon: ICONS.customers },
];