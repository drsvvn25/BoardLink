import { motion } from 'framer-motion';
import { MonitorIcon, DatabaseIcon } from '../../components/ui/Icons';

const servers = [
  { id: 'srv-usw-04', location: 'US-West-04', boards: 12, active: 8, cpu: 42, mem: 61, status: 'healthy', lastHb: 'Just now' },
  { id: 'srv-usw-01', location: 'US-West-01', boards: 10, active: 5, cpu: 28, mem: 44, status: 'healthy', lastHb: '5s ago' },
  { id: 'srv-usw-02', location: 'US-West-02', boards: 11, active: 3, cpu: 19, mem: 38, status: 'degraded', lastHb: '14m ago' },
  { id: 'srv-euc-01', location: 'EU-Central-01', boards: 8, active: 4, cpu: 33, mem: 52, status: 'healthy', lastHb: '2s ago' },
];

const statusStyle = { healthy: 'badge-green', degraded: 'badge-orange', offline: 'badge-red' };

export default function AdminHardware() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-surface-900">Hardware Monitoring</h1>
        <p className="text-sm text-surface-500 mt-0.5">Server health, board status, and live connection telemetry. Demo data shown.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Servers',   value: '4', icon: DatabaseIcon, bg: 'bg-primary-50', color: 'text-primary-600' },
          { label: 'Healthy',         value: '3', icon: MonitorIcon,  bg: 'bg-green-50',   color: 'text-green-600' },
          { label: 'Degraded',        value: '1', icon: MonitorIcon,  bg: 'bg-amber-50',   color: 'text-amber-600' },
          { label: 'Active Sessions', value: '20', icon: DatabaseIcon, bg: 'bg-cyan-50',   color: 'text-cyan-600' },
        ].map(({ label, value, icon: Icon, bg, color }) => (
          <div key={label} className="card">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-surface-500 font-medium">{label}</p>
              <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
            </div>
            <p className="text-3xl font-black text-surface-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200">
          <h2 className="font-bold text-surface-900">Server Node Status</h2>
          <p className="text-xs text-amber-600 mt-0.5">Demo telemetry — connect backend for live metrics.</p>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="table-header text-left">Node</th>
              <th className="table-header text-left">Location</th>
              <th className="table-header text-left">Boards</th>
              <th className="table-header text-left">CPU</th>
              <th className="table-header text-left">Memory</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-left">Last Heartbeat</th>
            </tr>
          </thead>
          <tbody>
            {servers.map(s => (
              <tr key={s.id} className="border-b border-surface-100 hover:bg-surface-50">
                <td className="table-cell font-mono text-xs text-surface-600">{s.id}</td>
                <td className="table-cell text-surface-700">{s.location}</td>
                <td className="table-cell">{s.active}/{s.boards}</td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-surface-100 rounded-full overflow-hidden w-16">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: `${s.cpu}%` }} />
                    </div>
                    <span className="text-xs text-surface-600">{s.cpu}%</span>
                  </div>
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-surface-100 rounded-full overflow-hidden w-16">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${s.mem}%` }} />
                    </div>
                    <span className="text-xs text-surface-600">{s.mem}%</span>
                  </div>
                </td>
                <td className="table-cell">
                  <span className={`badge ${statusStyle[s.status]} capitalize`}>{s.status}</span>
                </td>
                <td className="table-cell text-xs text-surface-500">{s.lastHb}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
