import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DownloadIcon, ArrowLeftIcon } from '../../components/ui/Icons';

const TERMINAL_LINES = [
  { t: 'cmd',  text: '$ esptool.py --chip esp32s3 write_flash 0x0 firmware.bin' },
  { t: 'out',  text: 'esptool.py v4.7.0  Serial port /dev/ttyUSB0' },
  { t: 'out',  text: 'Chip is ESP32-S3 (revision v0.2)' },
  { t: 'ok',   text: 'Flash: 8MB QSPI  Uploading stub...' },
  { t: 'ok',   text: 'Running stub... Configuring flash size...' },
  { t: 'ok',   text: '████████████████████ 100%  Wrote 1,347,536 bytes in 11.4s' },
  { t: 'ok',   text: 'Hash of data verified.' },
  { t: 'cmd',  text: '$ screen /dev/ttyUSB0 115200' },
  { t: 'serial',text: 'I (312) wifi: mode : sta (a4:cf:12:4e:28:30)' },
  { t: 'serial',text: 'I (1024) MQTT: Connected to broker mqtt.example.com:1883' },
  { t: 'serial',text: 'I (1200) SENSOR: Temperature: 24.5°C  Humidity: 61%' },
];

const lineColor = { cmd: 'text-cyan-400', out: 'text-surface-400', ok: 'text-green-400', serial: 'text-amber-300' };

const GPIO_PINS = [
  { name: 'GPIO0',  state: 'LOW',  dir: 'IN'  },
  { name: 'GPIO1',  state: 'HIGH', dir: 'OUT' },
  { name: 'GPIO2',  state: 'LOW',  dir: 'IN'  },
  { name: 'GPIO3',  state: 'HIGH', dir: 'OUT' },
  { name: 'GPIO4',  state: 'LOW',  dir: 'IN'  },
  { name: 'GPIO5',  state: 'HIGH', dir: 'OUT' },
];

export default function Workspace() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('terminal');
  const [connected]  = useState(true);
  const [elapsed]    = useState('00:41:28');

  return (
    <div className="flex flex-col h-full -m-6 lg:-m-7">

      {/* Toolbar */}
      <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-surface-200 shrink-0">
        <Link to="/dashboard/workspaces" className="btn-ghost text-xs py-1.5 px-2.5 gap-1.5">
          <ArrowLeftIcon className="w-3.5 h-3.5" /> Back
        </Link>
        <div className="h-4 w-px bg-surface-200" />
        <div>
          <span className="text-sm font-semibold text-surface-800">ESP32 MQTT Sensor</span>
          <span className="text-surface-400 mx-2">·</span>
          <span className="text-sm text-surface-500">ESP32-S3-DevKitC-1</span>
        </div>
        <span className={`badge ${connected ? 'badge-green' : 'badge-gray'} ml-1`}>
          <span className={`w-1.5 h-1.5 rounded-full ${connected ? 'bg-green-500' : 'bg-surface-400'}`} />
          {connected ? 'Connected' : 'Disconnected'}
        </span>
        {connected && (
          <span className="text-xs text-surface-500 font-mono bg-surface-100 px-2 py-1 rounded-lg">{elapsed}</span>
        )}
        <div className="ml-auto flex items-center gap-2">
          <button className="btn-ghost text-xs py-1.5 px-3">Reset Board</button>
          <button className="btn-danger text-xs py-1.5 px-3">Release Board</button>
        </div>
      </div>

      {/* Main 3-column layout */}
      <div className="flex-1 flex overflow-hidden min-h-0">

        {/* Left panel: Board info */}
        <aside className="w-52 border-r border-surface-200 bg-white flex flex-col shrink-0 overflow-y-auto hidden lg:flex">
          <div className="p-4 border-b border-surface-100">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">Board Info</p>
            <div className="space-y-2">
              {[
                ['Model',    'ESP32-S3-DevKitC-1'],
                ['Node',     'BL-ESP-14'],
                ['Server',   'srv-usw-04'],
                ['Port',     'ttyUSB0'],
                ['Baud',     '115200'],
                ['Voltage',  '3.3V / USB-C'],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[10px] text-surface-400 uppercase font-semibold">{k}</p>
                  <p className="text-xs text-surface-700 font-mono">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">GPIO Status</p>
            <div className="space-y-1.5">
              {GPIO_PINS.map(p => (
                <div key={p.name} className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-surface-600">{p.name}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-surface-400">{p.dir}</span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${p.state === 'HIGH' ? 'bg-green-100 text-green-700' : 'bg-surface-100 text-surface-500'}`}>{p.state}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Center: Terminal */}
        <div className="flex-1 flex flex-col bg-navy-950 min-w-0">
          {/* Tab bar */}
          <div className="flex items-center gap-1 px-4 py-2 bg-navy-900 border-b border-white/10 shrink-0">
            {['terminal', 'serial'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize ${
                  activeTab === t ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {t === 'terminal' ? 'Terminal' : 'Serial Monitor'}
              </button>
            ))}
            <button className="ml-auto btn-ghost text-xs py-1 px-2.5 text-white/40 hover:text-white">
              <DownloadIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Terminal output */}
          <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-0.5">
            {TERMINAL_LINES.map((l, i) => (
              <div key={i} className={lineColor[l.t]}>{l.text}</div>
            ))}
            <div className="flex items-center gap-1 mt-2">
              <span className="text-cyan-400">$</span>
              <span className="w-2 h-4 bg-cyan-400 animate-pulse" />
            </div>
          </div>

          {/* Input bar */}
          <div className="border-t border-white/10 px-4 py-3 flex items-center gap-3 shrink-0 bg-navy-900">
            <span className="text-cyan-400 font-mono text-sm shrink-0">$</span>
            <input
              className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-white/30"
              placeholder="Enter command..."
            />
          </div>
        </div>

        {/* Right panel: Status */}
        <aside className="w-52 border-l border-surface-200 bg-white flex-col shrink-0 overflow-y-auto hidden xl:flex">
          <div className="p-4 border-b border-surface-100">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Connection</p>
            <div className="space-y-2">
              {[
                ['Protocol', 'TLS 1.3 Tunnel'],
                ['Latency',  '14 ms'],
                ['Tunnel',   'wss://usw-04.boardlink.dev'],
                ['Session',  id ?? 'ws-001'],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[10px] text-surface-400 uppercase font-semibold">{k}</p>
                  <p className="text-xs text-surface-700 font-mono break-all">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Actions</p>
            <div className="space-y-2">
              <button className="btn-outline w-full text-xs py-2">Upload Firmware</button>
              <button className="btn-ghost w-full text-xs py-2">Clear Logs</button>
              <button className="btn-ghost w-full text-xs py-2">
                <DownloadIcon className="w-3.5 h-3.5" /> Download Logs
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom log bar */}
      <div className="shrink-0 bg-surface-900 border-t border-surface-700 px-4 py-2 flex items-center gap-4 text-xs text-surface-400">
        <span className="text-green-400 font-semibold">● CONNECTED</span>
        <span>|</span>
        <span>Events: 24</span>
        <span>|</span>
        <span>Errors: 0</span>
        <span className="ml-auto font-mono">Session: {elapsed}</span>
      </div>
    </div>
  );
}
