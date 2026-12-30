import { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { MenuIcon, XIcon, LogOutIcon } from '../ui/Icons';

const links = [
  { to: '/',             label: 'Home',          end: true },
  { to: '/boards',       label: 'Explore Boards'           },
  { to: '/how-it-works', label: 'How It Works'             },
  { to: '/docs',         label: 'Documentation'            },
  { to: '/pricing',      label: 'Pricing'                  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-surface-200'
          : 'bg-white border-b border-surface-200'
      }`}
    >
      <div className="container-page flex items-center h-16 gap-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-navy-700 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-cyan-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z"/>
            </svg>
          </div>
          <div className="leading-none">
            <div className="font-bold text-surface-900 text-[15px] tracking-tight group-hover:text-primary-600 transition-colors">BoardLink</div>
            <div className="text-[9px] text-surface-400 font-medium -mt-0.5">My Chip Server</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-primary-600 font-semibold'
                    : 'text-surface-600 hover:text-surface-900 hover:bg-surface-50'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-2.5 ml-auto shrink-0">
          {!user ? (
            <>
              <Link to="/login"    className="btn-ghost text-sm py-2 px-4">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-surface-100 rounded-xl px-3 py-1.5">
                <div className="w-6 h-6 rounded-lg bg-navy-700 flex items-center justify-center text-white text-xs font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-surface-700 max-w-[120px] truncate">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn-ghost text-sm py-2 px-3 text-surface-500 hover:text-red-600">
                <LogOutIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden ml-auto p-2 rounded-lg text-surface-600 hover:bg-surface-100"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mob"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-surface-200 bg-white"
          >
            <div className="container-page py-4 space-y-1">
              {links.map(({ to, label, end }) => (
                <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-primary-50 text-primary-700' : 'text-surface-700 hover:bg-surface-50'
                    }`
                  }
                >{label}</NavLink>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                {!user ? (
                  <>
                    <Link to="/login"    onClick={() => setMenuOpen(false)} className="btn-ghost w-full justify-center">Login</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">Get Started</Link>
                  </>
                ) : (
                  <button onClick={handleLogout} className="btn-ghost w-full justify-center text-red-600 hover:bg-red-50">Log out</button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
