import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ReportsPortalPage from './reports/ReportsPortalPage';
import KpiSummaryPage from './reports/KpiSummaryPage';
import SalesReportPage from './reports/SalesReportPage';
import CoverageReportPage from './reports/CoverageReportPage';
import ReportAnalyticsPage from './reports/ReportAnalyticsPage';

const Reports: React.FC = () => {
  return (
    <Routes>
      <Route index element={<ReportsPortalPage />} />
      <Route path="kpi-summary" element={<KpiSummaryPage />} />
      <Route path="sales" element={<SalesReportPage />} />
      <Route path="coverage" element={<CoverageReportPage />} />
      <Route path="analytics" element={<ReportAnalyticsPage />} />
      <Route path="*" element={<Navigate to="/reports" replace />} />
    </Routes>
  );
};

export default Reports;
