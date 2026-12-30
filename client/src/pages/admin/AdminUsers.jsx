import { useState } from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, PlusIcon } from '../../components/ui/Icons';

const users = [
  { id: 'U001', name: 'Super Admin',   email: 'admin@boardlink.dev',  role: 'super_admin', status: 'active', lastLogin: 'Just now' },
  { id: 'U002', name: 'Ops Admin',     email: 'ops@boardlink.dev',    role: 'admin',       status: 'active', lastLogin: '1 hour ago' },
  { id: 'U003', name: 'Alex Chen',     email: 'alex@university.edu',  role: 'customer',    status: 'active', lastLogin: '12 min ago' },
  { id: 'U004', name: 'Maria Lopez',   email: 'maria@lab.edu',        role: 'customer',    status: 'active', lastLogin: '2 hours ago' },
  { id: 'U005', name: 'James Wright',  email: 'dev@example.com',      role: 'customer',    status: 'inactive', lastLogin: '10 days ago' },
];

const roleBadge = { super_admin: 'badge-red', admin: 'badge-orange', customer: 'badge-blue' };
const roleLabel = { super_admin: 'Super Admin', admin: 'Admin', customer: 'Customer' };

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filtered = users.filter(u =>
    (roleFilter === 'All' || u.role === roleFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Users &amp; Roles</h1>
          <p className="text-sm text-surface-500 mt-0.5">Manage user accounts, assign roles, and control access.</p>
        </div>
        <button className="btn-primary text-sm gap-1.5"><PlusIcon className="w-4 h-4" /> Add User</button>
      </motion.div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="input-field pl-9 text-sm" />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input-field w-36 text-sm">
          <option value="All">All roles</option>
          <option value="super_admin">Super Admin</option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
        </select>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="table-header text-left">User</th>
              <th className="table-header text-left">Role</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-left">Last Login</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} className="border-b border-surface-100 hover:bg-surface-50">
                <td className="table-cell">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-navy-700 flex items-center justify-center text-white text-xs font-bold shrink-0">{u.name.charAt(0)}</div>
                    <div>
                      <p className="font-medium text-surface-800">{u.name}</p>
                      <p className="text-xs text-surface-400">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="table-cell">
                  <span className={`badge ${roleBadge[u.role]}`}>{roleLabel[u.role]}</span>
                </td>
                <td className="table-cell">
                  <span className={`badge ${u.status === 'active' ? 'badge-green' : 'badge-gray'} capitalize`}>{u.status}</span>
                </td>
                <td className="table-cell text-xs text-surface-500">{u.lastLogin}</td>
                <td className="table-cell text-right flex justify-end gap-1.5">
                  <button className="btn-ghost text-xs py-1.5 px-2.5">Edit</button>
                  <button className="btn-outline text-xs py-1.5 px-2.5">Change Role</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
