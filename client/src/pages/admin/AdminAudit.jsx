import { motion } from 'framer-motion';

const logs = [
  { id: 'L001', actor: 'super@boardlink.dev', action: 'Board status changed',    target: 'BL-STM-09 → Offline',          ip: '192.168.1.1',  time: '14m ago' },
  { id: 'L002', actor: 'alex@university.edu', action: 'Reservation created',     target: 'RES-8492 · ESP32-S3-DevKitC-1', ip: '203.45.12.9',  time: '41m ago' },
  { id: 'L003', actor: 'ops@boardlink.dev',   action: 'User role updated',       target: 'C003 → Admin',                 ip: '192.168.1.2',  time: '1h ago'  },
  { id: 'L004', actor: 'dev@example.com',     action: 'Firmware uploaded',       target: 'BL-ESP-14 · mqtt_v2.bin',      ip: '88.22.144.5',  time: '2h ago'  },
  { id: 'L005', actor: 'super@boardlink.dev', action: 'Board registered',        target: 'BL-RPI-05 · Raspberry Pi',     ip: '192.168.1.1',  time: '3h ago'  },
];

export default function AdminAudit() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900">Audit Logs</h1>
        <p className="text-sm text-surface-500 mt-1">Tamper-evident record of all administrative and user actions.</p>
      </motion.div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-header text-left">Actor</th>
              <th className="table-header text-left">Action</th>
              <th className="table-header text-left">Target</th>
              <th className="table-header text-left">IP</th>
              <th className="table-header text-left">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map(l => (
              <tr key={l.id} className="hover:bg-surface-50 transition-colors">
                <td className="table-cell text-xs text-surface-600">{l.actor}</td>
                <td className="table-cell font-medium text-surface-900">{l.action}</td>
                <td className="table-cell font-mono text-xs text-surface-600">{l.target}</td>
                <td className="table-cell font-mono text-xs text-surface-500">{l.ip}</td>
                <td className="table-cell text-xs text-surface-400">{l.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
