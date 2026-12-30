import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BoardIcon, UsersIcon, CalendarIcon, TerminalIcon } from '../../components/ui/Icons';

const statCards = [
  { label: 'Total Development Boards', value: '124', sub: '92 Available · 28 Reserved', subColor: 'text-green-700', icon: BoardIcon,    iconBg: 'bg-blue-50',   iconColor: 'text-primary-600' },
  { label: 'Offline / Maintenance',    value: '4',   sub: '2 USB hub resets pending',  subColor: 'text-red-700',   icon: BoardIcon,    iconBg: 'bg-red-50',    iconColor: 'text-red-600' },
  { label: 'Active Users',             value: '1,480', sub: '+14% this month',          subColor: 'text-cyan-700',  icon: UsersIcon,    iconBg: 'bg-cyan-50',   iconColor: 'text-cyan-600' },
  { label: 'Total Workspaces',         value: '312', sub: '28 live WebSocket tunnels',  subColor: 'text-surface-500',icon: TerminalIcon, iconBg: 'bg-purple-50',iconColor: 'text-purple-600' },
];

const utilization = [
  { label: 'ESP32 Series (44 boards)',    pct: 84, color: 'bg-primary-600' },
  { label: 'STM32 Nucleo (32 boards)',    pct: 71, color: 'bg-cyan-500' },
  { label: 'Arduino Uno / Nano (28 boards)', pct: 58, color: 'bg-surface-900' },
  { label: 'Raspberry Pi Pico (20 boards)',  pct: 63, color: 'bg-green-500' },
];

const offlineAlerts = [
  { id: 'BL-STM-09', name: 'Nucleo-H743ZI2',  status: 'offline',      msg: 'Heartbeat timeout on US-West-02 · 14m ago' },
  { id: 'BL-ESP-21', name: 'ESP32-S3-Box',    status: 'maintenance',  msg: 'Scheduled firmware flash verification' },
];

const fade = (d = 0) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, delay: d } });

export default function AdminHome() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fade(0)} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Admin Overview</h1>
          <p className="text-sm text-surface-500 mt-0.5">Hardware fleet availability, active reservations, and server health (demo telemetry).</p>
        </div>
        <Link to="/admin/boards" className="btn-primary text-sm gap-1.5">+ Manage Boards</Link>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, sub, subColor, icon: Icon, iconBg, iconColor }, i) => (
          <motion.div key={label} {...fade(0.08 + i * 0.06)} className="card">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-surface-500 font-medium">{label}</p>
              <div className={`w-8 h-8 rounded-xl ${iconBg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${iconColor}`} />
              </div>
            </div>
            <p className="text-3xl font-black text-surface-900 leading-none mb-2">{value}</p>
            <span className={`text-xs font-semibold ${subColor}`}>{sub}</span>
          </motion.div>
        ))}
      </div>

      {/* Two-column section */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Utilization chart */}
        <motion.div {...fade(0.3)} className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-surface-900">Board Utilization by Family</h2>
            <span className="text-xs text-surface-400">Last 7 Days</span>
          </div>
          <div className="space-y-4">
            {utilization.map(u => (
              <div key={u.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-surface-700">{u.label}</span>
                  <span className="text-sm font-semibold text-surface-900">{u.pct}%</span>
                </div>
                <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${u.pct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
                    className={`h-full rounded-full ${u.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Offline alerts */}
        <motion.div {...fade(0.35)} className="card">
          <h2 className="font-bold text-surface-900 mb-4">Offline Board Alerts</h2>
          <div className="space-y-3">
            {offlineAlerts.map(a => (
              <div key={a.id} className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                a.status === 'offline' ? 'border-red-200 bg-red-50' : 'border-amber-200 bg-amber-50'
              }`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm text-surface-800">{a.name} (#{a.id})</span>
                    <span className={`badge ${a.status === 'offline' ? 'badge-red' : 'badge-orange'} capitalize`}>
                      {a.status}
                    </span>
                  </div>
                  <p className="text-xs text-surface-500">{a.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent reservations */}
      <motion.div {...fade(0.4)} className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-surface-900">Recent Reservations</h2>
          <Link to="/admin/reservations" className="text-xs text-primary-600 hover:underline font-medium">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-surface-200 text-xs text-surface-500 uppercase tracking-wider">
                <th className="pb-3 text-left font-semibold">ID</th>
                <th className="pb-3 text-left font-semibold">Board</th>
                <th className="pb-3 text-left font-semibold">Customer</th>
                <th className="pb-3 text-left font-semibold">Status</th>
                <th className="pb-3 text-left font-semibold">Duration</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'RES-8492', board: 'ESP32-S3-DevKitC-1', customer: 'alex@university.edu', status: 'active',   dur: '1h' },
                { id: 'RES-8495', board: 'STM32 Nucleo-F446RE', customer: 'dev@example.com',    status: 'active',   dur: '3h' },
                { id: 'RES-8441', board: 'Arduino Uno R4 WiFi', customer: 'student@lab.edu',    status: 'upcoming', dur: '2h' },
              ].map(r => (
                <tr key={r.id} className="border-b border-surface-50 hover:bg-surface-50">
                  <td className="py-3 font-mono text-xs text-surface-500">{r.id}</td>
                  <td className="py-3 font-medium">{r.board}</td>
                  <td className="py-3 text-surface-600">{r.customer}</td>
                  <td className="py-3">
                    <span className={`badge ${r.status === 'active' ? 'badge-green' : 'badge-blue'} capitalize`}>{r.status}</span>
                  </td>
                  <td className="py-3 text-surface-500">{r.dur}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
