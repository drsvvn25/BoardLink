import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, FilterIcon, ChevronDownIcon, WifiIcon, CpuIcon } from '../../components/ui/Icons';

/* ── Board data ───────────────────────────────────── */
const boards = [
  {
    id: 'BL-ESP-14', name: 'ESP32-S3-DevKitC-1', manufacturer: 'Espressif', category: 'ESP32',
    status: 'available',
    specs: ['240 MHz Dual-Core', '8 MB Flash / 512 KB PSRAM'],
    interfaces: ['UART', 'SPI', 'I2C', 'USB-OTG'],
    wireless: 'Wi-Fi + BLE 5.0', maxSession: 'Max 4h / session',
  },
  {
    id: 'BL-STM-07', name: 'STM32 Nucleo-F446RE', manufacturer: 'STMicroelectronics', category: 'STM32',
    status: 'available',
    specs: ['180 MHz Cortex-M4', '512 KB Flash'],
    interfaces: ['SWD', 'CAN', 'SPI', 'UART'],
    wireless: 'ST-LINK/V2-1', maxSession: 'Max 4h / session',
  },
  {
    id: 'BL-ARD-03', name: 'Arduino Uno R4 WiFi', manufacturer: 'Arduino', category: 'Arduino',
    status: 'reserved',
    specs: ['48 MHz RA4M1', '256 KB Flash'],
    interfaces: ['Qwiic', 'UART', 'CAN'],
    wireless: 'Wi-Fi + BLE', maxSession: 'Max 2h / session',
  },
  {
    id: 'BL-RPI-05', name: 'Raspberry Pi Pico W', manufacturer: 'Raspberry Pi', category: 'Raspberry Pi',
    status: 'available',
    specs: ['133 MHz Dual M0+', '2 MB Flash'],
    interfaces: ['PIO', 'SPI', 'I2C', 'SWD'],
    wireless: 'Wi-Fi 802.11n', maxSession: 'Max 4h / session',
  },
  {
    id: 'BL-ESP-21', name: 'ESP32-C6-DevKitM-1', manufacturer: 'Espressif', category: 'ESP32',
    status: 'available',
    specs: ['160 MHz RISC-V', '4 MB Flash'],
    interfaces: ['Zigbee', 'UART', 'JTAG'],
    wireless: 'Wi-Fi 6 + Thread', maxSession: 'Max 3h / session',
  },
  {
    id: 'BL-STM-09', name: 'Nucleo-H743ZI2', manufacturer: 'STMicro', category: 'STM32',
    status: 'maintenance',
    specs: ['480 MHz Cortex-M7', '2 MB Flash / 1 MB RAM'],
    interfaces: ['ETH', 'FDCAN', 'SWO'],
    wireless: '10/100 Ethernet', maxSession: 'Max 2h / session',
  },
];

const categories = ['All Boards', 'ESP32', 'Arduino', 'Raspberry Pi', 'STM32', 'ARM Development', 'Other MCUs'];

/* ── Status badge ─────────────────────────────────── */
function StatusBadge({ status }) {
  if (status === 'available')   return <span className="badge badge-green">● Available</span>;
  if (status === 'reserved')    return <span className="badge badge-orange">● Reserved</span>;
  return <span className="badge badge-gray">Maintenance</span>;
}

/* ── Board card ───────────────────────────────────── */
function BoardCard({ board }) {
  const avail = board.status === 'available';
  const reserved = board.status === 'reserved';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className="card flex flex-col gap-3 h-full"
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-surface-100 flex items-center justify-center shrink-0">
            <CpuIcon className="w-5 h-5 text-surface-400" />
          </div>
          <div>
            <h3 className="font-semibold text-surface-900 text-sm leading-tight">{board.name}</h3>
            <p className="text-xs text-surface-400">{board.manufacturer} · {board.category}</p>
          </div>
        </div>
        <StatusBadge status={board.status} />
      </div>

      {/* Specs chips */}
      <div className="flex flex-wrap gap-1.5">
        {board.specs.map(s => (
          <span key={s} className="bg-surface-100 text-surface-600 text-xs px-2.5 py-0.5 rounded-full font-mono">{s}</span>
        ))}
      </div>

      {/* Wireless */}
      <div className="flex items-center gap-1.5 text-xs text-surface-500">
        <WifiIcon className="w-3.5 h-3.5 text-primary-500 shrink-0" />
        <span>{board.wireless}</span>
      </div>

      {/* Interfaces */}
      <div className="flex flex-wrap gap-1">
        {board.interfaces.map(iface => (
          <span key={iface} className="bg-primary-50 text-primary-700 text-xs px-2 py-0.5 rounded font-mono font-medium">{iface}</span>
        ))}
      </div>

      {/* Session limit */}
      <p className="text-xs text-surface-400">{board.maxSession}</p>

      {/* CTA buttons */}
      <div className="flex gap-2 mt-auto pt-1">
        <Link
          to={`/boards/${board.id}`}
          className={`flex-1 text-center text-sm py-2 rounded-xl font-semibold transition-all duration-200 ${
            avail
              ? 'btn-primary'
              : reserved
                ? 'inline-flex items-center justify-center btn-outline opacity-60 cursor-not-allowed pointer-events-none'
                : 'inline-flex items-center justify-center bg-surface-100 text-surface-400 cursor-not-allowed'
          }`}
          onClick={e => !avail && e.preventDefault()}
        >
          {avail ? 'Reserve Board' : reserved ? 'Schedule Slot' : 'Unavailable'}
        </Link>
        <Link
          to={`/boards/${board.id}`}
          className="btn-ghost text-sm py-2 px-3 border border-surface-200"
        >
          View
        </Link>
      </div>
    </motion.div>
  );
}

/* ── Page ─────────────────────────────────────────── */
export default function Boards() {
  const [search, setSearch]           = useState('');
  const [activeCategory, setCategory] = useState('All Boards');
  const [sortBy, setSortBy]           = useState('availability');
  const [filterOpen, setFilterOpen]   = useState(false);
  const [filters, setFilters]         = useState({
    availability: { available: false, reserved: false, maintenance: false },
    manufacturer: { espressif: false, st: false, arduino: false, rpi: false },
    connectivity: { wifi: false, ble: false, can: false },
  });

  const toggleFilter = (group, key) => {
    setFilters(f => ({ ...f, [group]: { ...f[group], [key]: !f[group][key] } }));
  };

  const resetFilters = () => {
    setFilters({
      availability: { available: false, reserved: false, maintenance: false },
      manufacturer: { espressif: false, st: false, arduino: false, rpi: false },
      connectivity: { wifi: false, ble: false, can: false },
    });
  };

  const filtered = useMemo(() => {
    let list = [...boards];

    // Category tab
    if (activeCategory !== 'All Boards') {
      list = list.filter(b => b.category === activeCategory);
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.manufacturer.toLowerCase().includes(q) ||
        b.wireless.toLowerCase().includes(q) ||
        b.interfaces.some(i => i.toLowerCase().includes(q)) ||
        b.specs.some(s => s.toLowerCase().includes(q))
      );
    }

    // Availability filter
    const avFilters = filters.availability;
    const avAny = avFilters.available || avFilters.reserved || avFilters.maintenance;
    if (avAny) {
      list = list.filter(b =>
        (avFilters.available && b.status === 'available') ||
        (avFilters.reserved && b.status === 'reserved') ||
        (avFilters.maintenance && b.status === 'maintenance')
      );
    }

    // Manufacturer filter
    const mfFilters = filters.manufacturer;
    const mfAny = mfFilters.espressif || mfFilters.st || mfFilters.arduino || mfFilters.rpi;
    if (mfAny) {
      list = list.filter(b =>
        (mfFilters.espressif && b.manufacturer === 'Espressif') ||
        (mfFilters.st && (b.manufacturer === 'STMicroelectronics' || b.manufacturer === 'STMicro')) ||
        (mfFilters.arduino && b.manufacturer === 'Arduino') ||
        (mfFilters.rpi && b.manufacturer === 'Raspberry Pi')
      );
    }

    // Connectivity filter
    const cnFilters = filters.connectivity;
    if (cnFilters.wifi)  list = list.filter(b => b.wireless.toLowerCase().includes('wi-fi'));
    if (cnFilters.ble)   list = list.filter(b => b.wireless.toLowerCase().includes('ble') || b.wireless.toLowerCase().includes('bluetooth'));
    if (cnFilters.can)   list = list.filter(b => b.interfaces.includes('CAN') || b.interfaces.includes('FDCAN'));

    // Sort
    if (sortBy === 'availability') {
      const order = { available: 0, reserved: 1, maintenance: 2 };
      list.sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3));
    }

    return list;
  }, [search, activeCategory, filters, sortBy]);

  return (
    <div className="bg-surface-50 min-h-screen">
      <div className="container-page py-10">

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-surface-900">Explore Development Boards</h1>
            <p className="text-surface-500 mt-1 text-sm">Browse, filter, and reserve physical microcontroller boards in real time.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-surface-500 shrink-0">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            Showing {filtered.length} of {boards.length} boards
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-1.5 flex-wrap mb-7 overflow-x-auto pb-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === c
                  ? 'bg-navy-700 text-white shadow-navy'
                  : 'bg-white border border-surface-200 text-surface-600 hover:bg-surface-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Body: sidebar + grid */}
        <div className="flex gap-6 items-start">

          {/* ── LEFT SIDEBAR ─── */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="card sticky top-20 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-surface-900 flex items-center gap-2">
                  <FilterIcon className="w-4 h-4 text-surface-400" />
                  Filters
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-xs text-primary-600 font-medium hover:text-primary-700 transition-colors"
                >
                  Reset all
                </button>
              </div>

              {/* Availability */}
              <div className="mb-5">
                <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Availability</h4>
                <div className="space-y-2.5">
                  {[
                    { key: 'available', label: 'Available Now' },
                    { key: 'reserved',  label: 'Reserved'      },
                    { key: 'maintenance', label: 'Maintenance'  },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.availability[key]}
                        onChange={() => toggleFilter('availability', key)}
                        className="w-3.5 h-3.5 rounded accent-primary-600"
                      />
                      <span className="text-sm text-surface-700 group-hover:text-surface-900 transition-colors">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Manufacturer */}
              <div className="mb-5">
                <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Manufacturer</h4>
                <div className="space-y-2.5">
                  {[
                    { key: 'espressif', label: 'Espressif Systems' },
                    { key: 'st',        label: 'STMicroelectronics' },
                    { key: 'arduino',   label: 'Arduino'            },
                    { key: 'rpi',       label: 'Raspberry Pi'       },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.manufacturer[key]}
                        onChange={() => toggleFilter('manufacturer', key)}
                        className="w-3.5 h-3.5 rounded accent-primary-600"
                      />
                      <span className="text-sm text-surface-700 group-hover:text-surface-900 transition-colors">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Connectivity */}
              <div>
                <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-3">Connectivity</h4>
                <div className="space-y-2.5">
                  {[
                    { key: 'wifi', label: 'Wi-Fi 802.11 b/g/n' },
                    { key: 'ble',  label: 'Bluetooth 5 (LE)'   },
                    { key: 'can',  label: 'CAN / Ethernet'      },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.connectivity[key]}
                        onChange={() => toggleFilter('connectivity', key)}
                        className="w-3.5 h-3.5 rounded accent-primary-600"
                      />
                      <span className="text-sm text-surface-700 group-hover:text-surface-900 transition-colors">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── RIGHT CONTENT ── */}
          <div className="flex-1 min-w-0">

            {/* Search + sort bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by board name, MCU, manufacturer, or interface e.g. ESP32, CAN, Wi-Fi..."
                  className="input-field pl-9 text-sm"
                />
              </div>
              <div className="relative shrink-0">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="input-field pr-8 text-sm appearance-none cursor-pointer w-full sm:w-auto"
                >
                  <option value="availability">Sort: Available First</option>
                  <option value="name">Sort: Name A–Z</option>
                </select>
                <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
              </div>

              {/* Mobile filter toggle */}
              <button
                className="lg:hidden btn-outline text-sm py-2 flex items-center gap-2"
                onClick={() => setFilterOpen(o => !o)}
              >
                <FilterIcon className="w-4 h-4" />
                Filters
              </button>
            </div>

            {/* Mobile filters panel */}
            <AnimatePresence>
              {filterOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="lg:hidden mb-6 card overflow-hidden"
                >
                  <div className="flex flex-wrap gap-6 p-5">
                    {[
                      { group: 'availability', label: 'Availability', items: [{ key: 'available', label: 'Available' }, { key: 'reserved', label: 'Reserved' }, { key: 'maintenance', label: 'Maintenance' }] },
                      { group: 'manufacturer', label: 'Manufacturer', items: [{ key: 'espressif', label: 'Espressif' }, { key: 'st', label: 'STMicro' }, { key: 'arduino', label: 'Arduino' }, { key: 'rpi', label: 'Raspberry Pi' }] },
                    ].map(section => (
                      <div key={section.group} className="min-w-[140px]">
                        <h4 className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">{section.label}</h4>
                        <div className="space-y-2">
                          {section.items.map(({ key, label }) => (
                            <label key={key} className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={filters[section.group][key]} onChange={() => toggleFilter(section.group, key)} className="w-3.5 h-3.5 rounded accent-primary-600" />
                              <span className="text-sm text-surface-700">{label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Board grid */}
            {filtered.length > 0 ? (
              <motion.div layout className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {filtered.map(board => (
                    <BoardCard key={board.id} board={board} />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="text-center py-20 text-surface-400">
                <SearchIcon className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="font-medium">No boards match your search.</p>
                <p className="text-sm mt-1">Try a different keyword or reset your filters.</p>
                <button onClick={() => { setSearch(''); resetFilters(); setCategory('All Boards'); }} className="mt-4 btn-outline text-sm py-2">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
