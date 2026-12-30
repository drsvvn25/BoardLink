import { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  HomeIcon, BoardIcon, CalendarIcon, TerminalIcon,
  BookIcon, KeyIcon, SettingsIcon, LogOutIcon,
  MenuIcon, XIcon, SearchIcon, SwitchIcon,
} from '../ui/Icons';

const navItems = [
  { to: '/dashboard',              label: 'Overview',       icon: HomeIcon,    end: true },
  { to: '/boards',                 label: 'Explore Boards', icon: BoardIcon             },
  { to: '/dashboard/reservations', label: 'My Reservations',icon: CalendarIcon          },
  { to: '/dashboard/workspaces',   label: 'My Workspaces',  icon: TerminalIcon          },
  { to: '/docs',                   label: 'Documentation',  icon: BookIcon              },
  { to: '/dashboard/api-keys',     label: 'API Keys',       icon: KeyIcon               },
  { to: '/dashboard/settings',     label: 'Settings',       icon: SettingsIcon          },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

  const handleLogout = () => { logout(); navigate('/'); };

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
            <div className="text-surface-500 text-[10px] font-medium">Developer Console</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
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
        <Link to="/admin" className="nav-item nav-item-inactive">
          <SwitchIcon className="w-4 h-4 shrink-0" />
          <span>Switch to Admin Panel</span>
        </Link>
        <button onClick={handleLogout} className="nav-item nav-item-inactive w-full text-left hover:text-white/80">
          <LogOutIcon className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-surface-50 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-56 flex-col shrink-0 border-r border-white/[0.06]">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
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

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-surface-200 px-5 h-16 flex items-center gap-4 shrink-0">
          <button className="lg:hidden p-2 rounded-lg hover:bg-surface-100" onClick={() => setSidebarOpen(true)}>
            <MenuIcon className="w-5 h-5 text-surface-600" />
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search boards, reservations, or workspaces..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-surface-200 rounded-lg bg-surface-50 focus:outline-none focus:ring-2 focus:ring-navy-700/15 focus:border-navy-700 focus:bg-white transition duration-150"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Notification bell */}
            <button className="relative p-2 rounded-lg hover:bg-surface-100 text-surface-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>

            {/* User */}
            {user && (
              <div className="flex items-center gap-2.5">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-surface-800 leading-tight">{user.name}</div>
                  <div className="text-[11px] text-surface-400 capitalize">{user.role}</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-navy-700 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
