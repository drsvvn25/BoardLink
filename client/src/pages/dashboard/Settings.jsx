import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { SettingsIcon, ShieldIcon } from '../../components/ui/Icons';

export default function DashSettings() {
  const { user } = useAuth();
  const [name, setName]   = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [saved, setSaved] = useState(false);

  const handleSave = e => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}>
        <h1 className="text-2xl font-semibold tracking-tight text-surface-900">Settings</h1>
        <p className="text-sm text-surface-500 mt-1">Manage your account preferences.</p>
      </motion.div>

      {/* Profile */}
      <div className="card">
        <div className="flex items-center gap-2 mb-5">
          <SettingsIcon className="w-4 h-4 text-primary-600" />
          <h2 className="text-base font-semibold tracking-tight text-surface-900">Profile</h2>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Full name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="input-field" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-surface-700">Email address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" />
          </div>
          <div className="flex items-center gap-3">
            <button type="submit" className="btn-primary text-sm">Save changes</button>
            {saved && <span className="badge-green">✓ Saved!</span>}
          </div>
        </form>
      </div>

      {/* Security */}
      <div className="card">
        <div className="flex items-center gap-2 mb-5">
          <ShieldIcon className="w-4 h-4 text-primary-600" />
          <h2 className="text-base font-semibold tracking-tight text-surface-900">Security</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-surface-800">Password</p>
              <p className="text-xs text-surface-400">Last changed 30 days ago</p>
            </div>
            <button className="btn-outline text-sm">Change password</button>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="card border-red-200 bg-red-50/50">
        <h2 className="text-base font-semibold tracking-tight text-red-800 mb-3">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-red-700">Delete account</p>
            <p className="text-xs text-red-500">Permanently remove your account and all data.</p>
          </div>
          <button className="btn-danger text-sm">Delete account</button>
        </div>
      </div>
    </div>
  );
}
