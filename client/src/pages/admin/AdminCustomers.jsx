import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, UsersIcon } from '../../components/ui/Icons';

const customers = [
  { id: 'C001', name: 'Alex Chen',    email: 'alex@university.edu', registered: '2026-10-01', status: 'active', reservations: 14, lastActive: '12 min ago' },
  { id: 'C002', name: 'Maria Lopez',  email: 'maria@lab.edu',       registered: '2026-11-14', status: 'active', reservations: 7,  lastActive: '2 hours ago' },
  { id: 'C003', name: 'James Wright', email: 'dev@example.com',     registered: '2026-09-05', status: 'active', reservations: 22, lastActive: 'Yesterday' },
  { id: 'C004', name: 'Priya Sharma', email: 'priya@institute.in',  registered: '2026-12-01', status: 'inactive', reservations: 2, lastActive: '10 days ago' },
];

export default function AdminCustomers() {
  const [search, setSearch] = useState('');
  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900">Customers</h1>
        <p className="text-sm text-surface-500 mt-1">View and manage registered customer accounts.</p>
      </motion.div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." className="input-field pl-9 text-sm" />
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-surface-200 bg-white px-3.5 py-2.5 text-sm text-surface-600">
          <UsersIcon className="w-4 h-4 text-surface-400" /> {customers.length} total
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-header text-left">Customer</th>
              <th className="table-header text-left">Registered</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-left">Reservations</th>
              <th className="table-header text-left">Last Active</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} className="hover:bg-surface-50 transition-colors">
                <td className="table-cell">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-100 border border-surface-200 flex items-center justify-center text-surface-600 text-xs font-semibold shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-surface-900">{c.name}</p>
                      <p className="text-xs text-surface-400">{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="table-cell text-xs">{c.registered}</td>
                <td className="table-cell">
                  <span className={`badge ${c.status === 'active' ? 'badge-green' : 'badge-gray'} capitalize`}>{c.status}</span>
                </td>
                <td className="table-cell">{c.reservations}</td>
                <td className="table-cell text-xs text-surface-500">{c.lastActive}</td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button className="btn-ghost text-xs py-1.5 px-2.5">View</button>
                    <button className="btn-outline text-xs py-1.5 px-2.5">Edit</button>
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
