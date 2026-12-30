import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon } from '../../components/ui/Icons';

const reservations = [
  { id: 'RES-8492', board: 'ESP32-S3-DevKitC-1', customer: 'alex@university.edu', start: '2026-12-29 15:00', end: '2026-12-29 16:00', status: 'active' },
  { id: 'RES-8495', board: 'STM32 Nucleo-F446RE', customer: 'dev@example.com',    start: '2026-12-29 15:00', end: '2026-12-29 18:00', status: 'active' },
  { id: 'RES-8441', board: 'Arduino Uno R4 WiFi', customer: 'student@lab.edu',    start: '2026-12-30 10:00', end: '2026-12-30 12:00', status: 'upcoming' },
  { id: 'RES-8398', board: 'Raspberry Pi Pico W', customer: 'researcher@uni.edu', start: '2026-12-28 09:00', end: '2026-12-28 11:00', status: 'completed' },
];

const statusStyle = { active: 'badge-green', upcoming: 'badge-blue', completed: 'badge-gray', cancelled: 'badge-red' };

export default function AdminReservations() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const filtered = reservations.filter(r => {
    const q = search.toLowerCase();
    return (status === 'All' || r.status === status.toLowerCase()) &&
           (r.board.toLowerCase().includes(q) || r.customer.toLowerCase().includes(q) || r.id.toLowerCase().includes(q));
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900">Reservation Management</h1>
        <p className="text-sm text-surface-500 mt-1">View, monitor, and manage all customer hardware reservations.</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by board, customer, or ID..." className="input-field pl-9 text-sm" />
        </div>
        <select value={status} onChange={e => setStatus(e.target.value)} className="input-field sm:w-36 text-sm">
          {['All', 'Active', 'Upcoming', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-header text-left">ID</th>
              <th className="table-header text-left">Board</th>
              <th className="table-header text-left">Customer</th>
              <th className="table-header text-left">Start</th>
              <th className="table-header text-left">End</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className="hover:bg-surface-50 transition-colors">
                <td className="table-cell font-mono text-xs text-surface-500">{r.id}</td>
                <td className="table-cell font-medium">{r.board}</td>
                <td className="table-cell text-surface-600 text-xs">{r.customer}</td>
                <td className="table-cell text-xs">{r.start}</td>
                <td className="table-cell text-xs">{r.end}</td>
                <td className="table-cell"><span className={`badge ${statusStyle[r.status]} capitalize`}>{r.status}</span></td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button className="btn-ghost text-xs py-1.5 px-2.5">View</button>
                    {r.status === 'active' || r.status === 'upcoming'
                      ? <button className="btn-danger text-xs py-1.5 px-2.5">Cancel</button>
                      : null
                    }
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
