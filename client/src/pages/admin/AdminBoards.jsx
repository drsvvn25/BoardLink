import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, PlusIcon, EditIcon } from '../../components/ui/Icons';

const boards = [
  { id: 'BL-ESP-14', name: 'ESP32-S3-DevKitC-1', manufacturer: 'Espressif', category: 'ESP32',  server: 'srv-usw-04 / ttyUSB0', status: 'available' },
  { id: 'BL-ARD-03', name: 'Arduino Uno R4 WiFi', manufacturer: 'Arduino',   category: 'ARM',   server: 'srv-usw-01 / ttyACM2', status: 'reserved' },
  { id: 'BL-STM-09', name: 'Nucleo-H743ZI2',       manufacturer: 'STMicro',   category: 'STM32', server: 'srv-usw-02 / stlink-04', status: 'offline' },
  { id: 'BL-RPI-05', name: 'Raspberry Pi Pico W',  manufacturer: 'Raspberry Pi', category: 'RP2040', server: 'srv-usw-03 / ttyACM0', status: 'available' },
  { id: 'BL-ESP-21', name: 'ESP32-C6-DevKitM-1',   manufacturer: 'Espressif', category: 'ESP32', server: 'srv-usw-04 / ttyUSB1', status: 'maintenance' },
];

const statusStyle = { available: 'badge-green', reserved: 'badge-orange', offline: 'badge-red', maintenance: 'badge-gray' };
const statusFilters = ['All Statuses', 'Available', 'Reserved', 'Offline', 'Maintenance'];

export default function AdminBoards() {
  const [search, setSearch]     = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [selected, setSelected] = useState([]);

  const filtered = boards.filter(b => {
    const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) || b.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All Statuses' || b.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map(b => b.id));
  const toggle    = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900">Board Management</h1>
          <p className="text-sm text-surface-500 mt-1">Add, configure, and monitor physical microcontroller boards across server nodes.</p>
        </div>
        <button className="btn-primary text-sm gap-1.5">
          <PlusIcon className="w-4 h-4" /> Add New Board
        </button>
      </motion.div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Filter by Board ID, name, or server node..."
            className="input-field pl-9 text-sm" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="input-field sm:w-44 text-sm">
          {statusFilters.map(f => <option key={f}>{f}</option>)}
        </select>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut', delay: 0.08 }}
        className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-header w-10">
                <input type="checkbox" onChange={toggleAll}
                  checked={selected.length === filtered.length && filtered.length > 0}
                  className="rounded" />
              </th>
              <th className="table-header text-left">Board ID</th>
              <th className="table-header text-left">Board &amp; Category</th>
              <th className="table-header text-left">Server / Device</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.id} className="hover:bg-surface-50 transition-colors">
                <td className="table-cell w-10">
                  <input type="checkbox" checked={selected.includes(b.id)} onChange={() => toggle(b.id)}
                    className="rounded" />
                </td>
                <td className="table-cell font-mono text-xs text-surface-500">{b.id}</td>
                <td className="table-cell">
                  <p className="font-semibold text-surface-900">{b.name}</p>
                  <p className="text-xs text-surface-500">{b.manufacturer} · {b.category}</p>
                </td>
                <td className="table-cell font-mono text-xs text-surface-500">{b.server}</td>
                <td className="table-cell">
                  <span className={`badge ${statusStyle[b.status]} capitalize`}>{b.status}</span>
                </td>
                <td className="table-cell text-right">
                  <button className="btn-outline text-xs py-1.5 px-3 gap-1.5">
                    <EditIcon className="w-3 h-3" /> Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-14 text-center text-surface-400 text-sm">No boards match your filter.</div>
        )}
      </motion.div>
    </div>
  );
}
