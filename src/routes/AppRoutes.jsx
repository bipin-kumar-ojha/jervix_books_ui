import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../constants';
import ProtectedRoute from './ProtectedRoute';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import ResumeBuilderPage from '../pages/ResumeBuilderPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<LandingPage />} />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardPage view="overview" />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.DASHBOARD_LIBRARY}
        element={
          <ProtectedRoute>
            <DashboardPage view="library" />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.DASHBOARD_BOOKS}
        element={
          <ProtectedRoute>
            <DashboardPage view="books" />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.DASHBOARD_RESUME_BUILDER}
        element={
          <ProtectedRoute>
            <ResumeBuilderPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}

export default AppRoutes;
