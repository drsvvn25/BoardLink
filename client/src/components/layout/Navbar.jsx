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
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur border-b border-surface-200'
          : 'bg-white border-b border-surface-100'
      }`}
    >
      <div className="container-page flex items-center h-16 gap-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-navy-700 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h2V4zm0 14v2h2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z"/>
            </svg>
          </div>
          <div className="leading-none">
            <div className="font-semibold text-surface-900 text-[15px] tracking-tight">BoardLink</div>
            <div className="text-[10px] text-surface-400 font-medium mt-0.5 tracking-wide">My Chip Server</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 flex-1">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-surface-900 bg-surface-100'
                    : 'text-surface-500 hover:text-surface-900 hover:bg-surface-50'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden lg:flex items-center gap-2 ml-auto shrink-0">
          {!user ? (
            <>
              <Link to="/login"    className="btn-ghost text-[13.5px]">Log in</Link>
              <Link to="/register" className="btn-primary text-[13.5px]">Get started</Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 border border-surface-200 rounded-lg pl-1.5 pr-3 py-1.5">
                <div className="w-6 h-6 rounded-md bg-navy-700 flex items-center justify-center text-white text-[11px] font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-[13px] font-medium text-surface-700 max-w-[120px] truncate">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn-ghost text-[13.5px] py-2 text-surface-500 hover:text-red-600">
                <LogOutIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden ml-auto p-2 -mr-2 rounded-lg text-surface-600 hover:bg-surface-100"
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
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t border-surface-200 bg-white"
          >
            <div className="container-page py-3 space-y-0.5">
              {links.map(({ to, label, end }) => (
                <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-surface-100 text-surface-900' : 'text-surface-600 hover:bg-surface-50'
                    }`
                  }
                >{label}</NavLink>
              ))}
              <div className="pt-3 flex flex-col gap-2 border-t border-surface-100 mt-3">
                {!user ? (
                  <>
                    <Link to="/login"    onClick={() => setMenuOpen(false)} className="btn-outline w-full justify-center">Log in</Link>
                    <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">Get started</Link>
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
