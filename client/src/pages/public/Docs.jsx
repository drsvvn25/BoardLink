import { useState } from 'react';
import { SearchIcon, BookIcon, ChevronRightIcon, InfoIcon } from '../../components/ui/Icons';

/* ── Sidebar nav data ─────────────────────────────── */
const sidebarSections = [
  {
    heading: 'Getting Started',
    links: [
      { id: 'quick-start',   label: 'Quick Start Guide', active: true },
      { id: 'account-setup', label: 'Account Setup' },
    ],
  },
  {
    heading: 'Hardware & Workspace',
    links: [
      { id: 'board-connection',  label: 'Board Connection'      },
      { id: 'workspace-guide',   label: 'Workspace Guide'       },
      { id: 'rest-api',          label: 'REST API Reference'    },
    ],
  },
  {
    heading: 'Support',
    links: [
      { id: 'troubleshooting', label: 'Troubleshooting' },
    ],
  },
];

/* ── Code block component ─────────────────────────── */
function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="rounded-xl overflow-hidden border border-surface-700 my-5">
      <div className="flex items-center justify-between bg-surface-800 px-4 py-2">
        <span className="text-xs font-mono font-semibold text-surface-300 uppercase tracking-[0.16em]">{lang}</span>
        <button
          onClick={handleCopy}
          className="text-xs text-surface-300 hover:text-white transition-colors px-2.5 py-1 rounded-md bg-surface-700 hover:bg-surface-600 font-medium"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="bg-surface-900 text-green-300 text-xs font-mono p-4 overflow-x-auto leading-relaxed whitespace-pre">
        {code}
      </pre>
    </div>
  );
}

/* ── Callout component ────────────────────────────── */
function Callout({ type = 'info', children }) {
  const styles = {
    info:    'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
  };
  return (
    <div className={`flex gap-3 border rounded-xl p-4 my-5 ${styles[type]}`}>
      <InfoIcon className="w-4 h-4 shrink-0 mt-0.5" />
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────── */
export default function Docs() {
  const [activeDoc, setActiveDoc]       = useState('quick-start');
  const [sidebarSearch, setSidebarSearch] = useState('');

  const filteredSections = sidebarSections.map(section => ({
    ...section,
    links: section.links.filter(l =>
      l.label.toLowerCase().includes(sidebarSearch.toLowerCase())
    ),
  })).filter(section => section.links.length > 0);

  return (
    <div className="bg-surface-50 min-h-screen">
      <div className="container-page py-10">
        <div className="flex gap-8 items-start">

          {/* ── LEFT SIDEBAR ──────────────────────────── */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-20 space-y-4">
            {/* Sidebar search */}
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search docs..."
                value={sidebarSearch}
                onChange={e => setSidebarSearch(e.target.value)}
                className="input-field pl-8 text-sm py-2"
              />
            </div>

            {/* Nav sections */}
            <nav className="space-y-5">
              {filteredSections.map(section => (
                <div key={section.heading}>
                  <h4 className="text-[11px] font-semibold text-surface-500 uppercase tracking-[0.16em] mb-2 px-1">
                    {section.heading}
                  </h4>
                  <ul className="space-y-0.5">
                    {section.links.map(link => (
                      <li key={link.id}>
                        <button
                          onClick={() => setActiveDoc(link.id)}
                          className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                            activeDoc === link.id
                              ? 'bg-primary-50 text-primary-700 font-semibold'
                              : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900'
                          }`}
                        >
                          {activeDoc === link.id && <ChevronRightIcon className="w-3 h-3 shrink-0" />}
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* ── MAIN CONTENT ──────────────────────────── */}
          <main className="flex-1 min-w-0">
            <div className="card max-w-3xl">

              {/* Breadcrumb */}
              <nav className="flex items-center gap-1.5 text-xs text-surface-400 mb-5">
                <BookIcon className="w-3.5 h-3.5" />
                <span>Documentation</span>
                <ChevronRightIcon className="w-3 h-3" />
                <span>Getting Started</span>
              </nav>

              {/* Badge */}
              <span className="badge badge-blue mb-4">
                Platform Guide · v2.4
              </span>

              {/* Article title */}
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-surface-900 mb-3">
                Getting Started with BoardLink
              </h1>
              <p className="text-surface-600 text-[15px] leading-relaxed mb-8 border-b border-surface-100 pb-8">
                This guide walks you through creating an account, reserving your first development board,
                and opening a remote workspace — all within your browser. No local toolchain installation is required.
              </p>

              {/* Section 1 */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold tracking-tight text-surface-900 mb-3">1. Reserve &amp; Connect a Board</h2>
                <p className="text-surface-600 text-sm leading-relaxed mb-3">
                  After creating your account, navigate to <strong>Explore Boards</strong> and pick a device that
                  matches your project requirements. Use the category filters to narrow by MCU family (ESP32, STM32,
                  Arduino, Raspberry Pi) or search by interface protocol (SPI, CAN, I2C). Click <em>Reserve Board</em>,
                  select a date and session duration, then confirm.
                </p>
                <p className="text-surface-600 text-sm leading-relaxed">
                  At your reserved start time, BoardLink powers on the board, establishes a secure WebSocket tunnel,
                  and redirects you to your workspace automatically. The board is exclusively yours for the duration
                  of the session — no other user can access it.
                </p>
              </section>

              {/* Section 2 */}
              <section className="mb-10">
                <h2 className="text-2xl font-semibold tracking-tight text-surface-900 mb-3">2. Query Available Boards via REST API</h2>
                <p className="text-surface-600 text-sm leading-relaxed mb-2">
                  You can query real-time board availability from your own tooling or CI pipeline using the BoardLink
                  REST API. All endpoints require a Bearer JWT token obtained from the{' '}
                  <code className="bg-surface-100 text-primary-700 text-xs px-1.5 py-0.5 rounded font-mono">/v1/auth/token</code> endpoint.
                </p>

                <CodeBlock
                  lang="bash"
                  code={`curl -X GET "https://api.boardlink.dev/v1/boards?status=available" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "Accept: application/json"`}
                />

                <p className="text-surface-600 text-sm leading-relaxed mt-3 mb-2">
                  A successful response returns a JSON array of board objects. Each object includes the board ID,
                  current status, and estimated next-available time:
                </p>

                <CodeBlock
                  lang="json"
                  code={`{
  "boards": [
    {
      "id": "BL-ESP-14",
      "name": "ESP32-S3-DevKitC-1",
      "status": "available",
      "category": "ESP32",
      "maxSessionMinutes": 240,
      "nextAvailable": null
    },
    {
      "id": "BL-STM-07",
      "name": "STM32 Nucleo-F446RE",
      "status": "available",
      "category": "STM32",
      "maxSessionMinutes": 240,
      "nextAvailable": null
    }
  ],
  "total": 2
}`}
                />
              </section>

              {/* Section 3 */}
              <section className="mb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-surface-900 mb-3">3. Troubleshooting Serial Output</h2>
                <p className="text-surface-600 text-sm leading-relaxed mb-3">
                  If the serial monitor in your workspace shows no output after flashing firmware, verify the following
                  before submitting a support ticket:
                </p>
                <ul className="list-disc list-inside text-sm text-surface-600 space-y-1.5 mb-4 pl-2">
                  <li>Confirm the baud rate in the workspace monitor matches <code className="bg-surface-100 font-mono text-xs px-1.5 py-0.5 rounded">Serial.begin()</code> in your sketch (usually 115200).</li>
                  <li>Ensure the firmware flash completed successfully — look for a green "Flash OK" banner.</li>
                  <li>Press the board&apos;s physical reset via the workspace Reset button to restart execution.</li>
                  <li>Check that your code calls <code className="bg-surface-100 font-mono text-xs px-1.5 py-0.5 rounded">Serial.println()</code> after the board initialises, not before.</li>
                </ul>

                <Callout type="info">
                  <strong>Tip:</strong> The ESP32-S3 and ESP32-C6 route USB serial through the built-in USB-JTAG
                  controller rather than a traditional CH340/CP2102 bridge. If you flashed firmware that re-configures
                  the USB peripheral, use the <em>UART0 fallback</em> port at 115200 baud instead.
                </Callout>

                <p className="text-surface-600 text-sm leading-relaxed">
                  If none of the above resolves the issue, the board may require a manual power cycle.
                  Use the <strong>Request Board Reset</strong> button in the workspace footer — this performs a
                  hard-power cycle with a 5-second drain delay.
                </p>
              </section>

              {/* Footer nav */}
              <div className="border-t border-surface-100 pt-5 flex items-center justify-between text-sm">
                <span className="text-surface-400 text-xs">Last updated: June 2025 · v2.4</span>
                <button
                  onClick={() => setActiveDoc('account-setup')}
                  className="btn-outline text-xs py-1.5 px-3"
                >
                  Next: Account Setup →
                </button>
              </div>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
