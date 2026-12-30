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
    <footer className="bg-navy-700 text-white/60">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6h4v4H4zm0 8h4v4H4zm8-8h4v4h-4zm0 8h4v4h-4zM8 4v2H6V4zm0 14v2H6v-2zm8-14v2h-2V4zm0 14v2h-2v-2zM4 10h2v4H4zm14 0h2v4h-2zM10 4h4v2h-4zm0 14h4v2h-4z"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-sm">BoardLink</div>
                <div className="text-white/40 text-[10px]">My Chip Server</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Cloud IoT hardware access platform powered by My Chip Server.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              All clusters operational
            </div>
          </div>

          {/* Link columns */}
          {cols.map(col => (
            <div key={col.heading}>
              <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">{col.heading}</h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© {new Date().getFullYear()} BoardLink · My Chip Server. All rights reserved.</span>
          <span className="text-white/30">API v2.4 · All clusters operational</span>
        </div>
      </div>
    </footer>
  );
}
