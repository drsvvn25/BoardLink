import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookIcon, PlusIcon, EditIcon, TrashIcon } from '../../components/ui/Icons';

const articles = [
  { id: 1, title: 'Quick Start Guide',      category: 'Getting Started', published: true,  updated: '2026-12-20' },
  { id: 2, title: 'Account Setup',           category: 'Getting Started', published: true,  updated: '2026-12-18' },
  { id: 3, title: 'Board Connection Guide',  category: 'Hardware',        published: true,  updated: '2026-12-15' },
  { id: 4, title: 'Workspace Guide',         category: 'Hardware',        published: false, updated: '2026-12-25' },
  { id: 5, title: 'REST API Reference',      category: 'API',             published: true,  updated: '2026-12-22' },
  { id: 6, title: 'Troubleshooting Serial',  category: 'Support',         published: true,  updated: '2026-12-10' },
];

export default function AdminDocsMgmt() {
  const [articles_, setArticles] = useState(articles);
  const toggle = id => setArticles(a => a.map(x => x.id === id ? { ...x, published: !x.published } : x));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Documentation Management</h1>
          <p className="text-sm text-surface-500 mt-0.5">Create, edit, and publish documentation articles.</p>
        </div>
        <button className="btn-primary text-sm gap-1.5"><PlusIcon className="w-4 h-4" /> New Article</button>
      </motion.div>

      <div className="card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="table-header text-left">Title</th>
              <th className="table-header text-left">Category</th>
              <th className="table-header text-left">Status</th>
              <th className="table-header text-left">Last Updated</th>
              <th className="table-header text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles_.map(a => (
              <tr key={a.id} className="border-b border-surface-100 hover:bg-surface-50">
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <BookIcon className="w-4 h-4 text-surface-400 shrink-0" />
                    <span className="font-medium">{a.title}</span>
                  </div>
                </td>
                <td className="table-cell">
                  <span className="badge badge-blue">{a.category}</span>
                </td>
                <td className="table-cell">
                  <button onClick={() => toggle(a.id)}
                    className={`badge cursor-pointer ${a.published ? 'badge-green' : 'badge-gray'}`}>
                    {a.published ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="table-cell text-xs text-surface-500">{a.updated}</td>
                <td className="table-cell text-right flex justify-end gap-1.5">
                  <button className="btn-ghost text-xs py-1.5 px-2.5"><EditIcon className="w-3.5 h-3.5" /></button>
                  <button className="btn-ghost text-xs py-1.5 px-2.5 hover:text-red-600"><TrashIcon className="w-3.5 h-3.5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
