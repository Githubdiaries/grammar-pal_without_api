import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useStore } from '../../store';

const ProtectedRoute: React.FC = () => {
  const user = useStore((state) => state.user);

  if (!user?.isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
// ← REFACTORED 2026
