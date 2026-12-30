import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TerminalIcon, PlusIcon, EditIcon, TrashIcon } from '../../components/ui/Icons';

const workspaces = [
  { id: 'ws-001', name: 'ESP32 MQTT Sensor',   board: 'ESP32-S3-DevKitC-1', status: 'connected', lastAccess: '12 min ago',  created: '2026-12-20' },
  { id: 'ws-002', name: 'STM32 Motor Control', board: 'STM32 Nucleo-F446RE', status: 'standby',   lastAccess: '1 hour ago',  created: '2026-12-18' },
  { id: 'ws-003', name: 'Arduino LED Matrix',  board: 'Arduino Uno R4 WiFi', status: 'idle',      lastAccess: 'Yesterday',   created: '2026-12-15' },
];

const statusStyle = {
  connected: 'badge-green',
  standby:   'badge-orange',
  idle:      'badge-gray',
};

export default function Workspaces() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900">My Workspaces</h1>
          <p className="text-sm text-surface-500 mt-1">Remote hardware sessions and configurations.</p>
        </div>
        <Link to="/boards" className="btn-primary text-sm gap-1.5">
          <PlusIcon className="w-4 h-4" /> New Workspace
        </Link>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {workspaces.map((w, i) => (
          <motion.div key={w.id}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: i * 0.06 }}
            className="card transition duration-150 hover:border-surface-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-surface-100 border border-surface-200 flex items-center justify-center">
                <TerminalIcon className="w-5 h-5 text-surface-500" />
              </div>
              <span className={`badge ${statusStyle[w.status]} capitalize`}>{w.status}</span>
            </div>
            <h3 className="text-base font-semibold tracking-tight text-surface-900 mb-0.5">{w.name}</h3>
            <p className="text-xs text-surface-500 mb-1">{w.board}</p>
            <p className="text-xs text-surface-400">Last accessed: {w.lastAccess}</p>

            <div className="mt-4 pt-4 border-t border-surface-200 flex gap-2">
              <Link to={`/dashboard/workspaces/${w.id}`} className="btn-primary text-xs py-1.5 flex-1 justify-center">
                Open Workspace
              </Link>
              <button className="btn-ghost text-xs py-1.5 px-2.5">
                <EditIcon className="w-3.5 h-3.5" />
              </button>
              <button className="btn-ghost text-xs py-1.5 px-2.5 hover:text-red-600 hover:bg-red-50">
                <TrashIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
