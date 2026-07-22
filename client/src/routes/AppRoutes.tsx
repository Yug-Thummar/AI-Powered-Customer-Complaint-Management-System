import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { DashboardPage } from '../pages/DashboardPage';
import { ComplaintIntakePage } from '../pages/ComplaintIntakePage';
import { ComplaintsListPage } from '../pages/ComplaintsListPage';
import { ComplaintDetailPage } from '../pages/ComplaintDetailPage';
import { CAPAManagementPage } from '../pages/CAPAManagementPage';
import { LoginPage } from '../pages/LoginPage';
import { SettingsPage } from '../pages/SettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<DashboardPage />} />
      <Route path="/log-complaint" element={<ComplaintIntakePage />} />
      <Route path="/complaints" element={<ComplaintsListPage />} />
      <Route path="/complaints/:id" element={<ComplaintDetailPage />} />
      <Route path="/capas" element={<CAPAManagementPage />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
};
