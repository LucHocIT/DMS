import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import RoutePortalPage from './routes/RoutePortalPage';
import RouteListPage from './routes/RouteListPage';
import RouteFormPage from './routes/RouteFormPage';
import RouteEditPage from './routes/RouteEditPage';
import RouteImportPage from './routes/RouteImportPage';
import RouteMapPage from './routes/RouteMapPage';

const RoutesPage: React.FC = () => {
    return (
        <Routes>
            <Route index element={<RoutePortalPage />} />
            <Route path="list" element={<RouteListPage />} />
            <Route path="new" element={<RouteFormPage />} />
            <Route path=":id/edit" element={<RouteEditPage />} />
            <Route path=":id/map" element={<RouteMapPage />} />
            <Route path="import" element={<RouteImportPage />} />
            <Route path="*" element={<Navigate to="/routes" replace />} />
        </Routes>
    );
};

export default RoutesPage;