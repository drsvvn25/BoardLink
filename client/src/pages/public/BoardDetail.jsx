import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon, CalendarIcon, BookIcon, ChipIcon, WifiIcon,
  ClockIcon, CheckCircleIcon, CpuIcon, DownloadIcon,
} from '../../components/ui/Icons';

/* ── Static board data (normally from API) ─────── */
const boardData = {
  'BL-ESP-14': {
    id: 'BL-ESP-14',
    name: 'ESP32-S3-DevKitC-1 (N8R8)',
    shortName: 'ESP32-S3-DevKitC-1',
    manufacturer: 'Espressif Systems',
    category: 'ESP32',
    status: 'available',
    description:
      'The ESP32-S3-DevKitC-1 is a full-featured development board built around Espressif\'s ESP32-S3 SoC. It combines dual-core performance with integrated Wi-Fi 4 and Bluetooth 5 (LE), 8 MB of Octal PSRAM, and native USB-OTG — making it a premier choice for IoT, edge-AI, and USB HID prototyping.',
    specs: [
      { label: 'Processor', value: '240 MHz' },
      { label: 'RAM/PSRAM', value: '512 KB / 8 MB' },
      { label: 'Flash', value: '8 MB QSPI' },
      { label: 'Wireless', value: 'Wi-Fi + BLE 5' },
    ],
    techSpecs: {
      core: [
        { label: 'Processor', value: 'Dual-Core Xtensa 32-bit LX7 (240 MHz)' },
        { label: 'SRAM / ROM', value: '512 KB SRAM / 384 KB ROM' },
        { label: 'External PSRAM & Flash', value: '8 MB Octal PSRAM · 8 MB Flash' },
        { label: 'Operating Voltage', value: '3.3 V Logic (5 V USB-C Input)' },
      ],
      connectivity: [
        { label: 'Wireless', value: 'Wi-Fi 802.11 b/g/n · Bluetooth 5 (LE)' },
        { label: 'GPIO Channels', value: '45 Programmable GPIOs' },
        { label: 'Supported Protocols', value: 'UART  SPI  I2C  I2S  PWM  ADC  USB OTG' },
        { label: 'Debug Interface', value: 'Built-in USB-Serial / JTAG Controller' },
      ],
    },
  },
};

const FALLBACK = boardData['BL-ESP-14'];

const TABS = ['Technical Specifications', 'Availability Calendar', 'Usage & GPIO Pinout'];
const DURATIONS = ['30 min', '1 hour', '2 hours', '4 hours'];

export default function BoardDetail() {
  const { id } = useParams();
  const board = boardData[id] ?? FALLBACK;

  const [activeTab, setActiveTab]   = useState(0);
  const [duration, setDuration]     = useState('1 hour');
  const [date, setDate]             = useState('');
  const [startTime, setStartTime]   = useState('09:00');

  const isAvailable = board.status === 'available';

  // Today as min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-surface-50 min-h-screen">
      <div className="container-page py-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-surface-500 mb-6">
          <Link to="/boards" className="hover:text-primary-600 transition-colors flex items-center gap-1">
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            Explore Boards
          </Link>
          <span>/</span>
          <span className="text-surface-400">{board.category}</span>
          <span>/</span>
          <span className="text-surface-700 font-medium">{board.shortName}</span>
        </nav>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">

          {/* ── LEFT COLUMN ─────────────────────────── */}
          <div className="space-y-5">

            {/* Main image placeholder */}
            <div className="bg-surface-100 rounded-xl h-72 flex flex-col items-center justify-center border border-surface-200">
              <CpuIcon className="w-16 h-16 text-surface-300 mb-3" />
              <p className="text-surface-400 font-medium text-sm">{board.shortName}</p>
              <p className="text-surface-300 text-xs mt-1">Node #{board.id}</p>
            </div>

            {/* Thumbnail row */}
            <div className="flex gap-2.5">
              {[
                { label: 'Top View', active: true },
                { label: 'Pin Detail' },
                { label: 'Dual USB-C' },
                { label: 'US-West-04' },
              ].map(thumb => (
                <div
                  key={thumb.label}
                  className={`flex-1 h-16 rounded-lg flex items-center justify-center text-xs font-medium cursor-pointer transition duration-150 border ${
                    thumb.active
                      ? 'border-navy-700 bg-navy-50 text-navy-700'
                      : 'border-surface-200 bg-white text-surface-500 hover:border-surface-300 hover:text-surface-700'
                  }`}
                >
                  {thumb.label}
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="border-b border-surface-200">
              <div className="flex gap-0">
                {TABS.map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(i)}
                    className={`px-5 py-3 text-sm font-medium border-b-2 transition duration-150 whitespace-nowrap ${
                      activeTab === i
                        ? 'border-primary-600 text-primary-600'
                        : 'border-transparent text-surface-500 hover:text-surface-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <div className="card">
              {activeTab === 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-sm font-semibold text-surface-700 mb-4 pb-2 border-b border-surface-100">
                      Core Architecture &amp; Memory
                    </h3>
                    <dl className="space-y-3">
                      {board.techSpecs.core.map(row => (
                        <div key={row.label}>
                          <dt className="text-xs font-medium text-surface-400 mb-0.5">{row.label}</dt>
                          <dd className="text-sm text-surface-800 font-medium">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-surface-700 mb-4 pb-2 border-b border-surface-100">
                      Connectivity &amp; Supported Protocols
                    </h3>
                    <dl className="space-y-3">
                      {board.techSpecs.connectivity.map(row => (
                        <div key={row.label}>
                          <dt className="text-xs font-medium text-surface-400 mb-0.5">{row.label}</dt>
                          <dd className="text-sm text-surface-800 font-medium font-mono leading-relaxed">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="text-center py-10 text-surface-400">
                  <CalendarIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium text-surface-600">Availability Calendar</p>
                  <p className="text-sm mt-1">Use the booking panel on the right to select your session date and time.</p>
                </div>
              )}

              {activeTab === 2 && (
                <div className="text-center py-10 text-surface-400">
                  <ChipIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="font-medium text-surface-600">GPIO Pinout Diagram</p>
                  <p className="text-sm mt-1">The interactive pinout diagram is available in the workspace after you reserve this board.</p>
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT COLUMN (sticky booking panel) ─── */}
          <div className="sticky top-20 space-y-4">
            <div className="card space-y-5">

              {/* Sub-header */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-surface-400 font-medium">{board.manufacturer} · Node #{board.id}</span>
                {isAvailable
                  ? <span className="badge badge-green">● Available Now</span>
                  : <span className="badge badge-orange">● Reserved</span>
                }
              </div>

              {/* Board title */}
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-surface-900 leading-tight">{board.name}</h1>
                <p className="text-sm text-surface-500 mt-2 leading-relaxed">{board.description}</p>
              </div>

              {/* Spec chips */}
              <div className="flex flex-wrap gap-2">
                {board.specs.map(s => (
                  <div key={s.label} className="bg-surface-50 border border-surface-200 rounded-lg px-3 py-1.5">
                    <span className="text-[10px] text-surface-400 block leading-none mb-0.5">{s.label}</span>
                    <span className="text-xs font-semibold text-surface-700 font-mono">{s.value}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-surface-100" />

              {/* Date & time */}
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 inline-block mr-1 text-surface-400" />
                    Reservation Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">
                    <ClockIcon className="w-3.5 h-3.5 inline-block mr-1 text-surface-400" />
                    Start Time
                  </label>
                  <select
                    value={startTime}
                    onChange={e => setStartTime(e.target.value)}
                    className="input-field text-sm"
                  >
                    {['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Duration picker */}
              <div>
                <label className="block text-sm font-medium text-surface-700 mb-2">Duration</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {DURATIONS.map(d => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      className={`py-2 rounded-lg text-xs font-medium transition duration-150 ${
                        duration === d
                          ? 'bg-navy-700 text-white shadow-sm'
                          : 'bg-surface-100 text-surface-600 hover:bg-surface-200 hover:text-surface-900'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA buttons */}
              <div className="space-y-2.5 pt-1">
                {isAvailable ? (
                  <Link
                    to={`/dashboard`}
                    className="btn-primary w-full justify-center py-3 text-sm"
                  >
                    <CheckCircleIcon className="w-4 h-4" />
                    Reserve Now
                  </Link>
                ) : (
                  <button disabled className="btn-primary w-full justify-center py-3 text-sm opacity-50 cursor-not-allowed">
                    Currently Reserved
                  </button>
                )}
                <Link to="/docs" className="btn-outline w-full justify-center py-3 text-sm">
                  <BookIcon className="w-4 h-4" />
                  Documentation
                </Link>
              </div>

              {/* Footer note */}
              <p className="text-xs text-surface-400 text-center">
                Sessions auto-terminate at the end of the selected duration. Hardware is released immediately.
              </p>
            </div>

            {/* Firmware download */}
            <div className="card bg-primary-50 border-primary-100 flex items-center gap-3">
              <DownloadIcon className="w-5 h-5 text-primary-600 shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-primary-800">Starter Firmware</p>
                <p className="text-primary-600 text-xs">ESP-IDF Blink + Serial Echo example</p>
              </div>
              <a href="#" className="ml-auto btn-primary text-xs py-1.5 px-3">Get</a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
