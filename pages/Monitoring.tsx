import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import MonitorPortalPage from './monitor/MonitorPortalPage';
import StaffLocationPage from './monitor/StaffLocationPage';
import VisitMonitorPage from './monitor/VisitMonitorPage';
import PhotoMonitorPage from './monitor/PhotoMonitorPage';
import IssueMonitorPage from './monitor/IssueMonitorPage';

const MonitorPage: React.FC = () => {
    return (
        <Routes>
            <Route index element={<MonitorPortalPage />} />
            <Route path="staff-location" element={<StaffLocationPage />} />
            <Route path="visits" element={<VisitMonitorPage />} />
            <Route path="photos" element={<PhotoMonitorPage />} />
            <Route path="issues" element={<IssueMonitorPage />} />
            <Route path="*" element={<Navigate to="/monitor" replace />} />
        </Routes>
    );
};

export default MonitorPage;