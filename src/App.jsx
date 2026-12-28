import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './admin/Login';
import AdminLayout from './admin/AdminLayout';
import DashboardHome from './pages/DashboardHome';
import MedicinesPage from './pages/MedicinePage';
import OrdersPage from './pages/OrderPage';
import RefillsPage from './pages/RefillsPage';
import LicensePage from './pages/LicencePage';

const isAdminAuthenticated = () =>
  localStorage.getItem('aarogya_admin_auth') === 'true';

const ProtectedAdmin = ({ children }) =>
  isAdminAuthenticated() ? children : <Navigate to="/" replace />;

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          isAdminAuthenticated() ? (
            <Navigate to="/admin/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedAdmin>
            <AdminLayout />
          </ProtectedAdmin>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardHome />} />

        {/* Medicines & Stock Sub-Routes */}
        <Route path="medicines" element={<MedicinesPage mode="all" />} />
        <Route path="medicines/add" element={<MedicinesPage mode="add" />} />
        <Route path="medicines/low-stock" element={<MedicinesPage mode="low" />} />

        <Route path="orders" element={<OrdersPage />} />
        <Route path="refills" element={<RefillsPage />} />
        <Route path="license" element={<LicensePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
