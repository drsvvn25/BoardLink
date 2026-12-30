import { useState } from 'react';
import { motion } from 'framer-motion';
import { KeyIcon, PlusIcon, TrashIcon, EyeIcon, EyeOffIcon } from '../../components/ui/Icons';

const sampleKeys = [
  { id: 'k1', name: 'CI/CD Pipeline',  prefix: 'bl_live_', suffix: '••••••••••••••••••xK2m', created: '2026-12-01', lastUsed: '2 hours ago',  scope: 'read:boards' },
  { id: 'k2', name: 'Local Dev Script', prefix: 'bl_live_', suffix: '••••••••••••••••••pR9f', created: '2026-11-14', lastUsed: '5 days ago',   scope: 'read:boards write:reservations' },
];

export default function ApiKeys() {
  const [showKey, setShowKey] = useState({});

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-surface-900">API Keys</h1>
          <p className="text-sm text-surface-500 mt-1">Authenticate programmatic access to the BoardLink REST API.</p>
        </div>
        <button className="btn-primary text-sm gap-1.5">
          <PlusIcon className="w-4 h-4" /> Generate New Key
        </button>
      </motion.div>

      {/* Info callout */}
      <div className="card bg-primary-50/60 border-primary-100 flex gap-3">
        <KeyIcon className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-primary-800 mb-1">Keep your API keys secure</p>
          <p className="text-[13px] leading-relaxed text-primary-700">Keys grant access to your account. Store them in environment variables, not in code. Keys are shown only once at creation.</p>
        </div>
      </div>

      {/* Keys table */}
      <div className="card p-0 overflow-hidden">
        <div className="grid grid-cols-5 table-header">
          <span>Name</span>
          <span className="col-span-2">Key</span>
          <span>Last Used</span>
          <span className="text-right">Actions</span>
        </div>
        {sampleKeys.map(k => (
          <div key={k.id} className="grid grid-cols-5 items-center hover:bg-surface-50 transition-colors">
            <div className="table-cell">
              <p className="text-sm font-medium text-surface-800">{k.name}</p>
              <p className="text-xs text-surface-400">{k.scope}</p>
            </div>
            <div className="table-cell col-span-2 font-mono text-xs text-surface-600 flex items-center gap-2">
              <span>{k.prefix}</span>
              <span>{showKey[k.id] ? '1a2b3c4d5e6f7g8h9i0j' : k.suffix}</span>
              <button onClick={() => setShowKey(s => ({ ...s, [k.id]: !s[k.id] }))}
                className="text-surface-400 hover:text-surface-700">
                {showKey[k.id] ? <EyeOffIcon className="w-3.5 h-3.5" /> : <EyeIcon className="w-3.5 h-3.5" />}
              </button>
            </div>
            <span className="table-cell text-xs text-surface-500">{k.lastUsed}</span>
            <div className="table-cell text-right">
              <button className="btn-ghost text-xs py-1.5 px-2.5 hover:text-red-600 hover:bg-red-50">
                <TrashIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-surface-50 border-surface-200">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-surface-500 mb-3">Usage Example</p>
        <div className="bg-navy-950 rounded-lg p-4 font-mono text-xs text-green-400 overflow-x-auto">
          <div className="text-surface-400">{'# Query available boards using your API key'}</div>
          <div>{'curl -X GET "https://api.boardlink.dev/v1/boards?status=available" \\'}</div>
          <div>{'  -H "Authorization: Bearer YOUR_API_KEY" \\'}</div>
          <div>{'  -H "Accept: application/json"'}</div>
        </div>
      </div>
    </div>
  );
}
