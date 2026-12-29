import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import AdminLayout from '../components/layout/AdminLayout';
import ProtectedRoute from '../components/layout/ProtectedRoute';

// Public pages
import Home from '../pages/public/Home';
import Boards from '../pages/public/Boards';
import Docs from '../pages/public/Docs';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import NotFound from '../pages/NotFound';

// Customer dashboard pages
import DashboardHome from '../pages/dashboard/DashboardHome';
import Reservations from '../pages/dashboard/Reservations';
import Workspace from '../pages/dashboard/Workspace';

// Admin pages
import AdminHome from '../pages/admin/AdminHome';
import AdminBoards from '../pages/admin/AdminBoards';
import AdminUsers from '../pages/admin/AdminUsers';

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public Website ── */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/boards" element={<Boards />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ── Customer Dashboard (protected) ── */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/dashboard/reservations" element={<Reservations />} />
        <Route path="/dashboard/workspace" element={<Workspace />} />
      </Route>

      {/* ── Admin Panel (protected, admin only) ── */}
      <Route
        element={
          <ProtectedRoute role={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminHome />} />
        <Route path="/admin/boards" element={<AdminBoards />} />
        <Route path="/admin/users" element={<AdminUsers />} />
      </Route>

      {/* ── 404 ── */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
