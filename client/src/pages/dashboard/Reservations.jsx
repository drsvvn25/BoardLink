import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CalendarIcon, SearchIcon, BoardIcon } from '../../components/ui/Icons';

const TABS = ['Upcoming', 'Active', 'Completed', 'Cancelled'];

const sampleReservations = [
  { id: 'RES-8492', board: 'ESP32-S3-DevKitC-1', type: 'ESP32', start: '2026-12-29 15:00', end: '2026-12-29 16:00', duration: '1 hour', status: 'active' },
  { id: 'RES-8495', board: 'STM32 Nucleo-F446RE', type: 'STM32', start: '2026-12-29 15:00', end: '2026-12-29 18:00', duration: '3 hours', status: 'active' },
  { id: 'RES-8441', board: 'Arduino Uno R4 WiFi', type: 'Arduino', start: '2026-12-30 10:00', end: '2026-12-30 12:00', duration: '2 hours', status: 'upcoming' },
  { id: 'RES-8398', board: 'Raspberry Pi Pico W', type: 'RP2040', start: '2026-12-28 09:00', end: '2026-12-28 11:00', duration: '2 hours', status: 'completed' },
];

const statusBadge = {
  active:    'badge-green',
  upcoming:  'badge-blue',
  completed: 'badge-gray',
  cancelled: 'badge-red',
};

export default function Reservations() {
  const [tab, setTab]       = useState('Active');
  const [search, setSearch] = useState('');

  const filtered = sampleReservations.filter(r => {
    const matchTab    = tab === 'All' || r.status === tab.toLowerCase();
    const matchSearch = r.board.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900">My Reservations</h1>
          <p className="text-sm text-surface-500 mt-1">Manage your hardware sessions and bookings.</p>
        </div>
        <Link to="/boards" className="btn-primary text-sm">+ New Reservation</Link>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-surface-100 rounded-lg w-fit">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              tab === t ? 'bg-white text-surface-900 shadow-xs border border-surface-200' : 'text-surface-500 hover:text-surface-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search reservations..." className="input-field pl-9 text-sm" />
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }} className="card p-0 overflow-hidden">
        <div className="grid grid-cols-7 table-header">
          <span className="col-span-1">ID</span>
          <span className="col-span-2">Board</span>
          <span>Start</span>
          <span>End</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <CalendarIcon className="w-10 h-10 text-surface-300 mb-3" />
            <p className="font-medium text-surface-500 mb-1">No reservations found</p>
            <p className="text-sm text-surface-400 mb-4">Try a different filter or make a new reservation.</p>
            <Link to="/boards" className="btn-primary text-sm">Browse Boards</Link>
          </div>
        ) : (
          filtered.map(r => (
            <div key={r.id} className="grid grid-cols-7 items-center hover:bg-surface-50 transition-colors">
              <span className="table-cell font-mono text-xs text-surface-500 col-span-1">{r.id}</span>
              <div className="table-cell col-span-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-surface-100 flex items-center justify-center shrink-0">
                    <BoardIcon className="w-3.5 h-3.5 text-surface-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-surface-800">{r.board}</p>
                    <p className="text-xs text-surface-400">{r.type}</p>
                  </div>
                </div>
              </div>
              <span className="table-cell text-xs">{r.start}</span>
              <span className="table-cell text-xs">{r.end}</span>
              <span className="table-cell">
                <span className={`badge ${statusBadge[r.status]} capitalize`}>{r.status}</span>
              </span>
              <div className="table-cell text-right flex justify-end gap-2">
                {r.status === 'active' && (
                  <Link to="/dashboard/workspaces" className="btn-primary text-xs py-1.5 px-3">Open</Link>
                )}
                <button className="btn-ghost text-xs py-1.5 px-3">Details</button>
              </div>
            </div>
          ))
        )}
      </motion.div>
    </div>
  );
}
