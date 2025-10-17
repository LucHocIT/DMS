import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ICONS } from '../constants';

interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const BREADCRUMB_LABELS: { [key: string]: string } = {
    'dashboard': 'Dashboard',
    'monitor': 'Giám sát',
    'staff-location': 'Vị trí nhân viên',
    'visits': 'Lịch sử viếng thăm',
    'photos': 'Hình ảnh',
    'issues': 'Sự cố',
    'customers': 'Khách hàng & NPP',
    'pending': 'Chờ duyệt',
    'distributors': 'Nhà phân phối',
    'routes': 'Quản lý tuyến',
    'list': 'Danh sách tuyến',
    'new': 'Tạo tuyến mới',
    'edit': 'Chỉnh sửa tuyến',
    'import': 'Import tuyến',
    'map': 'Bản đồ tuyến',
    'reports': 'Báo cáo & KPI',
    'kpi-summary': 'Tổng hợp KPI',
    'sales': 'Báo cáo doanh số',
    'coverage': 'Báo cáo độ phủ',
    'analytics': 'Phân tích',
    'profile': 'Hồ sơ cá nhân',
    'info': 'Chi tiết hồ sơ',
    'change-password': 'Đổi mật khẩu',
};

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const dropdown = useRef<HTMLDivElement>(null);
    const location = useLocation();

    // close on click outside
    useEffect(() => {
        const clickHandler = ({ target }: MouseEvent) => {
            if (!dropdown.current) return;
            if (
                !dropdownOpen ||
                dropdown.current.contains(target as Node) ||
                trigger.current?.contains(target as Node)
            )
                return;
            setDropdownOpen(false);
        };
        document.addEventListener('click', clickHandler);
        return () => document.removeEventListener('click', clickHandler);
    });

    const getBreadcrumbs = () => {
        const paths = location.pathname.split('/').filter((x) => x);
        const breadcrumbs = paths.map((path, index) => {
            const href = `/${paths.slice(0, index + 1).join('/')}`;
             // For dynamic parts like route IDs, try to find a generic label
            const label = BREADCRUMB_LABELS[path] || (BREADCRUMB_LABELS[paths[index-1]] ? `Chi tiết` : path);
            return { href, label };
        });
        return [{ href: '/', label: 'Home' }, ...breadcrumbs];
    };

    const breadcrumbs = getBreadcrumbs();

    return (
        <header className="sticky top-0 z-30 flex w-full bg-white shadow-sm">
            <div className="flex flex-grow items-center justify-between px-4 py-3 md:px-6 2xl:px-11">
                <div className="flex items-center gap-2 sm:gap-4 lg:hidden">
                    <button
                        className="z-50 block rounded-lg border border-gray-200 bg-white p-1.5 shadow-sm lg:hidden"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSidebarOpen(!sidebarOpen);
                        }}
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <div className="hidden sm:block">
                        <h1 className="text-xl font-semibold text-gray-800">DMS Diligo</h1>
                    </div>
                </div>

                <div className="hidden lg:block">
                     <nav>
                        <ol className="flex items-center gap-2">
                        {breadcrumbs.map((crumb, index) => (
                            <li key={index} className="flex items-center">
                            <Link to={crumb.href} className="font-medium text-navy-blue hover:text-aqua-blue">
                                {crumb.label}
                            </Link>
                            {index < breadcrumbs.length - 1 && <span className="mx-2">/</span>}
                            </li>
                        ))}
                        </ol>
                    </nav>
                </div>

                <div className="relative">
                    <button
                        ref={trigger}
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-4"
                    >
                        <span className="hidden text-right lg:block">
                            <span className="block text-sm font-medium text-gray-800">
                                Nguyễn Minh
                            </span>
                            <span className="block text-xs text-gray-500">Sales Supervisor</span>
                        </span>
                        <img src="https://picsum.photos/seed/user/40/40" alt="User" className="h-10 w-10 rounded-full" />
                    </button>
                    {dropdownOpen && (
                        <div
                            ref={dropdown}
                            className="absolute right-0 mt-4 flex w-60 flex-col rounded-lg border border-gray-200 bg-white shadow-lg"
                        >
                            <ul className="flex flex-col gap-5 border-b border-gray-200 px-6 py-4">
                                <li>
                                    <Link to="/profile" className="flex items-center gap-3.5 text-sm font-medium duration-300 ease-in-out hover:text-aqua-blue" onClick={() => setDropdownOpen(false)}>
                                        {ICONS.profile}
                                        My Profile
                                    </Link>
                                </li>
                            </ul>
                            <button className="flex items-center gap-3.5 py-4 px-6 text-sm font-medium duration-300 ease-in-out text-red-500 hover:text-red-700">
                                {ICONS.logout}
                                Log Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;