import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BoardIcon, CalendarIcon, TerminalIcon, ClockIcon, ArrowRightIcon, CheckCircleIcon } from '../../components/ui/Icons';

const statCards = [
  { label: 'Active Reservations', value: '2',   sub: 'Live Connections',    subColor: 'text-green-600 bg-green-100',  icon: BoardIcon,    iconBg: 'bg-blue-50',   iconColor: 'text-primary-600' },
  { label: 'Available Boards',    value: '18',  sub: 'Across 3 clusters',   subColor: 'text-surface-500 bg-surface-100', icon: CalendarIcon, iconBg: 'bg-cyan-50',   iconColor: 'text-cyan-600' },
  { label: 'Total Workspaces',    value: '4',   sub: '2 ESP32 · 2 STM32',   subColor: 'text-surface-500 bg-surface-100', icon: TerminalIcon, iconBg: 'bg-purple-50',  iconColor: 'text-purple-600' },
  { label: 'Hours Used (Dec)',    value: '34.5h', sub: '60h monthly quota',  subColor: 'text-amber-700 bg-amber-100',  icon: ClockIcon,    iconBg: 'bg-amber-50',  iconColor: 'text-amber-600' },
];

const activeBoards = [
  { id: 'RES-8492', name: 'ESP32-S3-DevKitC-1', status: 'connected', remaining: '01h 18m', category: 'ESP32' },
  { id: 'RES-8495', name: 'STM32 Nucleo-F446RE', status: 'standby',  remaining: '02h 45m', category: 'STM32' },
];

const recentActivities = [
  { icon: '⚡', text: 'Flashed mqtt_sensor_v2.bin to ESP32-S3',  time: '12 minutes ago',  color: 'text-green-600' },
  { icon: '📅', text: 'Reserved STM32 Nucleo-F446RE for 3 hours', time: '1 hour ago',       color: 'text-primary-600' },
  { icon: '📥', text: 'Downloaded UART serial log (184 KB)',       time: 'Yesterday · 19:40 UTC', color: 'text-cyan-600' },
];

const quickActions = [
  { label: 'Explore Boards',    to: '/boards',                 desc: 'Find available hardware' },
  { label: 'Reserve Hardware',  to: '/boards',                 desc: 'Book a board slot' },
  { label: 'Open Workspace',    to: '/dashboard/workspaces',   desc: 'Start remote session' },
  { label: 'View Documentation',to: '/docs',                   desc: 'Guides & API reference' },
];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d } });

export default function DashboardHome() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <motion.div {...fade(0)} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">
            Welcome back, {user?.name?.split(' ')[0] ?? 'Developer'}!
          </h1>
          <p className="text-sm text-surface-500 mt-0.5">
            You have 2 active hardware sessions and 1 upcoming reservation today.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2.5">
          <Link to="/dashboard/workspaces" className="btn-primary gap-2">
            <TerminalIcon className="w-4 h-4" /> Open Workspace
          </Link>
          <Link to="/boards" className="btn-outline gap-2">
            <span>+</span> Reserve Hardware
          </Link>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, sub, subColor, icon: Icon, iconBg, iconColor }, i) => (
          <motion.div key={label} {...fade(0.08 + i * 0.06)} className="card">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-surface-500 font-medium">{label}</p>
              <div className={`w-8 h-8 rounded-xl ${iconBg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
            </div>
            <p className="text-3xl font-black text-surface-900 leading-none mb-2">{value}</p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${subColor}`}>{sub}</span>
          </motion.div>
        ))}
      </div>

      {/* Two-column section */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Currently Active Boards */}
        <motion.div {...fade(0.3)} className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-surface-900">Currently Active Boards</h2>
            <Link to="/dashboard/workspaces" className="text-xs text-primary-600 hover:underline font-medium">Manage all</Link>
          </div>
          <div className="space-y-3">
            {activeBoards.map(b => (
              <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl border border-surface-100 hover:border-primary-200 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-surface-100 flex items-center justify-center shrink-0">
                  <BoardIcon className="w-5 h-5 text-surface-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-surface-800 truncate">{b.name}</p>
                    {b.status === 'connected'
                      ? <span className="badge badge-green shrink-0">Connected</span>
                      : <span className="badge badge-orange shrink-0">Standby</span>
                    }
                  </div>
                  <p className="text-xs text-surface-400">{b.id} · Remaining: {b.remaining}</p>
                </div>
                <Link
                  to="/dashboard/workspaces"
                  className={b.status === 'connected' ? 'btn-navy text-xs py-1.5 px-3 shrink-0' : 'btn-outline text-xs py-1.5 px-3 shrink-0'}
                >
                  {b.status === 'connected' ? '⬛ Open Workspace' : '⬛ Connect'}
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activities */}
        <motion.div {...fade(0.35)} className="card">
          <h2 className="font-bold text-surface-900 mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${i === 0 ? 'bg-green-500' : i === 1 ? 'bg-primary-500' : 'bg-cyan-500'}`} />
                <div>
                  <p className="text-sm text-surface-700">{a.text}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div {...fade(0.4)} className="card">
        <h2 className="font-bold text-surface-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(({ label, to, desc }) => (
            <Link
              key={to + label}
              to={to}
              className="p-4 rounded-xl border border-surface-200 hover:border-primary-300 hover:bg-primary-50/40 transition-all group"
            >
              <p className="text-sm font-semibold text-surface-800 group-hover:text-primary-700 transition-colors">{label}</p>
              <p className="text-xs text-surface-400 mt-0.5">{desc}</p>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
