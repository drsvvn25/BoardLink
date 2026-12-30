import { Link } from 'react-router-dom';

const cols = [
  {
    heading: 'Platform',
    links: [
      { to: '/boards',       label: 'Explore Boards'  },
      { to: '/how-it-works', label: 'How It Works'    },
      { to: '/pricing',      label: 'Pricing'         },
    ],
  },
  {
    heading: 'Developers',
    links: [
      { to: '/docs',   label: 'Documentation'    },
      { to: '/docs',   label: 'REST API Reference'},
      { to: '/boards', label: 'Hardware Status'  },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { to: '/', label: 'Terms of Service' },
      { to: '/', label: 'Privacy Policy'   },
      { to: '/', label: 'Acceptable Use'   },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-surface-400">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h2V4zm0 14v2h2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">BoardLink</div>
                <div className="text-surface-500 text-[10px] mt-0.5">My Chip Server</div>
              </div>
            </Link>
            <p className="text-[13px] leading-relaxed max-w-xs text-surface-500">
              Cloud IoT hardware access platform powered by My Chip Server.
            </p>
            <div className="flex items-center gap-2 text-[12px] text-surface-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              All clusters operational
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.heading}>
              <h4 className="text-white text-[11px] font-semibold uppercase tracking-widest mb-4">{col.heading}</h4>
              <ul className="space-y-2.5 text-[13px]">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-surface-500 hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-surface-500">
          <span>© {new Date().getFullYear()} BoardLink · My Chip Server. All rights reserved.</span>
          <span>API v2.4</span>
        </div>
      </div>
    </footer>
  );
}
