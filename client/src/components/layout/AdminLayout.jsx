import { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HomeIcon, BoardIcon, CalendarIcon, UsersIcon,
  MonitorIcon, DatabaseIcon, BookIcon, ActivityIcon,
  SettingsIcon, LogOutIcon, MenuIcon, SwitchIcon,
} from '../ui/Icons';

const navItems = [
  { to: '/admin',                label: 'Dashboard',             icon: HomeIcon,     end: true },
  { to: '/admin/boards',         label: 'Board Management',      icon: BoardIcon              },
  { to: '/admin/reservations',   label: 'Reservations',          icon: CalendarIcon           },
  { to: '/admin/customers',      label: 'Customers',             icon: UsersIcon              },
  { to: '/admin/users',          label: 'Users & Roles',         icon: UsersIcon              },
  { to: '/admin/hardware',       label: 'Hardware Monitoring',   icon: MonitorIcon            },
  { to: '/admin/docs-mgmt',      label: 'Documentation',         icon: BookIcon               },
  { to: '/admin/audit',          label: 'Audit Logs',            icon: ActivityIcon           },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-navy-900">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z"/>
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">BoardLink</div>
            <div className="text-surface-500 text-[10px] font-medium">Admin Control</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to + label}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 border-t border-white/[0.08] pt-3 space-y-1">
        <Link to="/dashboard" className="nav-item nav-item-inactive">
          <SwitchIcon className="w-4 h-4 shrink-0" />
          <span>Customer View</span>
        </Link>
        <Link to="/" className="nav-item nav-item-inactive">
          <LogOutIcon className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-surface-50 overflow-hidden">
      <aside className="hidden lg:flex w-56 flex-col shrink-0 border-r border-white/[0.06]">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-surface-900/40" onClick={() => setSidebarOpen(false)} />
            <motion.div key="dr" initial={{ x: -224 }} animate={{ x: 0 }} exit={{ x: -224 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-56">
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Admin top bar */}
        <header className="bg-white border-b border-surface-200 px-6 h-16 flex items-center gap-4 shrink-0">
          <button className="lg:hidden p-2 rounded-lg hover:bg-surface-100" onClick={() => setSidebarOpen(true)}>
            <MenuIcon className="w-5 h-5 text-surface-600" />
          </button>
          {/* Breadcrumb info */}
          <div className="flex items-center gap-2 text-sm text-surface-500">
            <span className="font-medium text-surface-800">My Chip Server</span>
            <span>·</span>
            <span>Cluster Operations</span>
          </div>
          <div className="flex items-center gap-2 ml-2">
            <span className="badge badge-green text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              All Nodes Healthy
            </span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm font-medium text-surface-700">Super Admin</span>
            <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-white text-xs font-bold">SA</div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
