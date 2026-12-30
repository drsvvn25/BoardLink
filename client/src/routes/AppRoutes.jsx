import { Routes, Route } from 'react-router-dom';
import PublicLayout    from '../components/layout/PublicLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import AdminLayout     from '../components/layout/AdminLayout';

// Public pages
import Home        from '../pages/public/Home';
import Boards      from '../pages/public/Boards';
import BoardDetail from '../pages/public/BoardDetail';
import HowItWorks  from '../pages/public/HowItWorks';
import Docs        from '../pages/public/Docs';
import Pricing     from '../pages/public/Pricing';
import Login       from '../pages/public/Login';
import Register    from '../pages/public/Register';
import ForgotPwd   from '../pages/public/ForgotPassword';
import NotFound    from '../pages/NotFound';

// Customer dashboard
import DashboardHome from '../pages/dashboard/DashboardHome';
import Reservations  from '../pages/dashboard/Reservations';
import Workspaces    from '../pages/dashboard/Workspaces';
import Workspace     from '../pages/dashboard/Workspace';
import ApiKeys       from '../pages/dashboard/ApiKeys';
import DashSettings  from '../pages/dashboard/Settings';

// Admin panel
import AdminHome         from '../pages/admin/AdminHome';
import AdminBoards       from '../pages/admin/AdminBoards';
import AdminReservations from '../pages/admin/AdminReservations';
import AdminCustomers    from '../pages/admin/AdminCustomers';
import AdminUsers        from '../pages/admin/AdminUsers';
import AdminHardware     from '../pages/admin/AdminHardware';
import AdminAudit        from '../pages/admin/AdminAudit';
import AdminDocsMgmt     from '../pages/admin/AdminDocsMgmt';

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public ── */}
      <Route element={<PublicLayout />}>
        <Route path="/"             element={<Home />} />
        <Route path="/boards"       element={<Boards />} />
        <Route path="/boards/:id"   element={<BoardDetail />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/docs"         element={<Docs />} />
        <Route path="/pricing"      element={<Pricing />} />
        <Route path="/login"        element={<Login />} />
        <Route path="/register"     element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPwd />} />
      </Route>

      {/* ── Customer Dashboard ── */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index                     element={<DashboardHome />} />
        <Route path="reservations"       element={<Reservations />} />
        <Route path="workspaces"         element={<Workspaces />} />
        <Route path="workspaces/:id"     element={<Workspace />} />
        <Route path="api-keys"           element={<ApiKeys />} />
        <Route path="settings"           element={<DashSettings />} />
      </Route>

      {/* ── Admin Panel ── */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index                   element={<AdminHome />} />
        <Route path="boards"           element={<AdminBoards />} />
        <Route path="reservations"     element={<AdminReservations />} />
        <Route path="customers"        element={<AdminCustomers />} />
        <Route path="users"            element={<AdminUsers />} />
        <Route path="hardware"         element={<AdminHardware />} />
        <Route path="audit"            element={<AdminAudit />} />
        <Route path="docs-mgmt"        element={<AdminDocsMgmt />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
