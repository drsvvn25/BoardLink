import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function Boards() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    return boards.filter((b) => {
      const matchSearch = b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.desc.toLowerCase().includes(search.toLowerCase());
      const matchFilter =
        filter === 'all' || (filter === 'available' ? b.available : !b.available);
      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Boards</h1>
        <p className="text-gray-500 mb-8">Discover and reserve microcontroller development boards.</p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search boards..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'available', 'reserved'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Board Grid */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((b, i) => (
          <motion.div
            key={b.name}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ y: -8 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-3">
              <motion.span
                whileHover={{ scale: 1.3, rotate: 15 }}
                className="text-3xl inline-block"
              >
                {b.icon}
              </motion.span>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  b.available
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {b.available ? 'Available' : 'Reserved'}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{b.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{b.desc}</p>
            <button
              className={`w-full transition-all duration-200 ${
                b.available
                  ? 'btn-primary'
                  : 'btn-outline opacity-50 cursor-not-allowed'
              }`}
              disabled={!b.available}
            >
              {b.available ? 'Reserve' : 'Unavailable'}
            </button>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 text-gray-400"
        >
          <div className="text-5xl mb-4">🔍</div>
          <p>No boards match your search.</p>
        </motion.div>
      )}
    </div>
  );
}

const boards = [
  { name: 'Arduino Uno R3', icon: '🔵', desc: 'Classic 8-bit AVR board, ideal for beginners.', available: true },
  { name: 'STM32 Nucleo-F446RE', icon: '🟢', desc: '180 MHz ARM Cortex-M4 with FPU.', available: true },
  { name: 'Raspberry Pi 4B', icon: '🍓', desc: 'Quad-core ARM Cortex-A72 single-board computer.', available: false },
  { name: 'ESP32-DevKitC', icon: '📡', desc: 'Wi-Fi + BT SoC, great for IoT projects.', available: true },
  { name: 'Arduino Mega 2560', icon: '🔷', desc: 'Extended I/O for complex projects.', available: false },
  { name: 'Nordic nRF52840 DK', icon: '🟣', desc: 'Bluetooth 5 + Thread development kit.', available: true },
];
