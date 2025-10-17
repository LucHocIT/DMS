import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import CustomerPortalPage from './customers/CustomerPortalPage';
import CustomerPendingPage from './customers/CustomerPendingPage';
import CustomerDetailPage from './customers/CustomerDetailPage';
import DistributorPendingPage from './customers/DistributorPendingPage';
import DistributorDetailPage from './customers/DistributorDetailPage';

const CustomersPage: React.FC = () => {
    return (
        <Routes>
            <Route index element={<CustomerPortalPage />} />
            <Route path="pending" element={<CustomerPendingPage />} />
            <Route path=":id" element={<CustomerDetailPage />} />
            <Route path="distributors/pending" element={<DistributorPendingPage />} />
            <Route path="distributors/:id" element={<DistributorDetailPage />} />
            <Route path="*" element={<Navigate to="/customers" replace />} />
        </Routes>
    );
};

export default CustomersPage;