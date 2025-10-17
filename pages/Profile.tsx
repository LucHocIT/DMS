import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProfilePage from './profile/ProfilePage';
import ProfileInfoPage from './profile/ProfileInfoPage';
import ChangePasswordPage from './profile/ChangePasswordPage';

const Profile: React.FC = () => {
  return (
    <Routes>
      <Route index element={<ProfilePage />} />
      <Route path="info" element={<ProfileInfoPage />} />
      <Route path="change-password" element={<ChangePasswordPage />} />
      <Route path="*" element={<Navigate to="/profile" replace />} />
    </Routes>
  );
};

export default Profile;
