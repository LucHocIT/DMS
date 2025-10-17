import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import MonitorPage from './pages/Monitoring';
import CustomersPage from './pages/Customers';
import RoutesPage from './pages/Routes';
import ReportsAndKPI from './pages/ReportsAndKPI';
import Profile from './pages/Profile';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-light-gray font-sans">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light-gray p-4 md:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Navigate replace to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/monitor/*" element={<MonitorPage />} />
            <Route path="/customers/*" element={<CustomersPage />} />
            <Route path="/routes/*" element={<RoutesPage />} />
            <Route path="/reports/*" element={<ReportsAndKPI />} />
            <Route path="/profile/*" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;