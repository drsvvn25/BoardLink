import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ZapIcon, CalendarIcon, TerminalIcon, ShieldIcon, GlobeIcon, BookIcon,
  CheckIcon, ArrowRightIcon, CpuIcon, WifiIcon, ChipIcon,
} from '../../components/ui/Icons';

/* ── Fade/slide helpers ───────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.3, delay, ease: 'easeOut' },
});

/* ── Data ─────────────────────────────────────────── */
const steps = [
  { n: 1, title: 'Create Account', desc: 'Sign up with your email in under a minute — no credit card required.' },
  { n: 2, title: 'Explore Hardware', desc: 'Browse the full board catalogue filtered by MCU family, specs, or availability.' },
  { n: 3, title: 'Reserve a Board', desc: 'Pick an open time slot and lock your session instantly from the booking panel.' },
  { n: 4, title: 'Open Workspace', desc: 'Your browser-based workspace launches automatically with the board connected.' },
  { n: 5, title: 'Connect & Develop', desc: 'Flash firmware, monitor UART output, and debug in real time over a secure tunnel.' },
  { n: 6, title: 'Release Hardware', desc: 'End your session and free the board for other developers on the platform.' },
];

const featuredBoards = [
  { name: 'ESP32-S3-DevKitC-1', mfr: 'Espressif', category: 'ESP32', status: 'available', spec: '240 MHz Dual-Core · Wi-Fi + BLE 5', id: 'BL-ESP-14' },
  { name: 'STM32 Nucleo-F446RE', mfr: 'STMicro', category: 'STM32', status: 'available', spec: '180 MHz Cortex-M4 · 512 KB Flash', id: 'BL-STM-07' },
  { name: 'Arduino Uno R4 WiFi', mfr: 'Arduino', category: 'Arduino', status: 'reserved', spec: '48 MHz RA4M1 · Wi-Fi + BLE', id: 'BL-ARD-03' },
  { name: 'Raspberry Pi Pico W', mfr: 'Raspberry Pi', category: 'Raspberry Pi', status: 'available', spec: '133 MHz Dual M0+ · Wi-Fi 802.11n', id: 'BL-RPI-05' },
];

const platformFeatures = [
  { icon: CpuIcon, title: 'Real Hardware Access', desc: 'Every board on the platform is a physical device — no emulation, no simulation. You get the exact electrical behaviour of real silicon.' },
  { icon: CalendarIcon, title: 'Instant Reservations', desc: 'Reserve a board slot in seconds. Sessions are confirmed immediately with calendar blocking so there is never a conflict.' },
  { icon: TerminalIcon, title: 'Remote Workspace', desc: 'An in-browser IDE with integrated serial monitor, firmware flash tool, and GPIO visualiser launches with every reservation.' },
  { icon: ShieldIcon, title: 'JWT Secured', desc: 'Every API call and WebSocket tunnel is authenticated with short-lived JWTs. TLS 1.3 encrypts all data in transit.' },
  { icon: GlobeIcon, title: '24 / 7 Availability', desc: 'Boards are online around the clock. Scheduled maintenance windows are announced 24 hours in advance and kept under 15 minutes.' },
  { icon: ZapIcon, title: 'REST API Access', desc: 'Automate reservations, query board telemetry, and trigger firmware flashes programmatically from your CI/CD pipeline.' },
];

const useCases = [
  {
    title: 'Academic Research',
    desc: 'Universities and research labs use BoardLink to give students access to identical hardware regardless of location. Run the same experiment from a dorm room or a data centre.',
    tags: ['Course Labs', 'Remote Exams', 'Team Projects'],
  },
  {
    title: 'Product Development',
    desc: 'Prototype firmware on the target MCU before physical boards arrive. Share a live board session with your team for collaborative debug and hardware-in-the-loop testing.',
    tags: ['HIL Testing', 'Team Debug', 'CI Firmware'],
  },
  {
    title: 'Embedded Learning',
    desc: 'Start learning embedded systems without buying hardware. Access real microcontrollers on day one, work through curated tutorials, and build a hardware portfolio online.',
    tags: ['Beginners', 'Self-Paced', 'Portfolio'],
  },
];

const whyPoints = [
  { title: 'No hardware to buy or maintain', desc: 'Skip the upfront cost of dev kits, programmer dongles, and USB hubs. BoardLink keeps the hardware running and replaces faulty units automatically.' },
  { title: 'Zero local toolchain setup', desc: 'Your workspace comes with the compiler, flasher, and serial monitor pre-installed. Open a browser and start writing firmware in minutes.' },
  { title: 'Share & collaborate in real time', desc: 'Invite a teammate to your session with a single link. Both of you see the same serial output and can flash firmware simultaneously.' },
];

/* ── Status badge helper ──────────────────────────── */
function StatusBadge({ status }) {
  if (status === 'available') return <span className="badge badge-green"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Available</span>;
  if (status === 'reserved')  return <span className="badge badge-orange"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Reserved</span>;
  return <span className="badge badge-gray">Maintenance</span>;
}

/* ── Component ────────────────────────────────────── */
export default function Home() {
  return (
    <div className="overflow-x-hidden">

      {/* ── 1. HERO ─────────────────────────────────── */}
      <section className="bg-white border-b border-surface-200">
        <div className="container-page py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 border border-surface-200 bg-surface-50 rounded-lg px-3 py-1.5 mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
            <span className="text-xs font-medium text-surface-500">Platform Live · US-West &amp; EU-Central</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight text-surface-900 mb-6 max-w-3xl"
          >
            Your Hardware.<br />
            Anywhere. Anytime.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12, ease: 'easeOut' }}
            className="text-base leading-relaxed text-surface-600 max-w-2xl mb-10"
          >
            Access real microcontroller development boards remotely. Build, test, and experiment
            with physical hardware directly from your browser — no setup, no shipping, no waiting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.18, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-3 mb-16"
          >
            <Link to="/boards" className="btn-primary px-7 py-3 text-base">
              Explore Boards
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-surface-300 bg-white text-surface-700 font-medium text-base hover:bg-surface-100 hover:border-surface-300 transition duration-150"
            >
              Get Started Free
            </Link>
          </motion.div>

          {/* Workspace preview card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.24, ease: 'easeOut' }}
            className="max-w-lg bg-navy-900 border border-surface-200 rounded-xl overflow-hidden shadow-card"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-navy-800">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs text-white/40 font-mono">serial-monitor · /dev/ttyUSB0 · 115200 baud</span>
            </div>
            {/* Terminal body */}
            <div className="font-mono text-xs p-4 space-y-1">
              <p className="text-green-400">I (342) boot: ESP-IDF v5.1.2</p>
              <p className="text-green-400">I (350) boot: chip revision: v0.1</p>
              <p className="text-white/50">I (358) esp_image: segment 0: paddr=00010020</p>
              <p className="text-green-400">I (402) app_start: Starting scheduler on PRO CPU</p>
              <p className="text-white/45">I (412) wifi: wifi driver task: 3fca1f88</p>
              <p className="text-green-400">I (420) example: Connected to AP — SSID: BoardLink-Lab</p>
              <p className="text-white/55">I (428) example: Socket listening on port 3333 ▌</p>
            </div>
            {/* Board chip indicator */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-t border-white/10 bg-navy-800">
              <ChipIcon className="w-4 h-4 text-white/50" />
              <span className="text-xs font-mono text-white/70">ESP32-S3-DevKitC-1</span>
              <span className="text-white/30 text-xs">·</span>
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Connected
              </span>
              <span className="ml-auto text-xs text-white/30 font-mono">Node #BL-ESP-14</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. STATS BAR ────────────────────────────── */}
      <section className="bg-white border-b border-surface-200">
        <div className="container-page py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '50+',    label: 'Physical Boards'    },
              { value: '24/7',   label: 'Remote Access'      },
              { value: '1,480+', label: 'Active Developers'  },
              { value: '99.9%',  label: 'Uptime SLA'         },
            ].map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.05)}>
                <div className="text-3xl md:text-4xl font-semibold text-navy-700 tracking-tight">{s.value}</div>
                <div className="text-[13px] text-surface-500 mt-1 font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. HOW IT WORKS ─────────────────────────── */}
      <section className="bg-surface-50 py-16 sm:py-24">
        <div className="container-page">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="eyebrow">Process</span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-surface-900 tracking-tight mt-3">How BoardLink Works</h2>
            <p className="text-[15px] leading-relaxed text-surface-600 mt-3 max-w-xl mx-auto">
              From sign-up to live hardware access in six straightforward steps.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.n} {...fadeUp(i * 0.05)} className="card">
                <div className="w-8 h-8 rounded-lg bg-navy-700 text-white flex items-center justify-center font-semibold text-[13px] mb-4">
                  {s.n}
                </div>
                <h3 className="font-semibold text-surface-900 text-[15px] mb-1.5">{s.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. FEATURED BOARDS ──────────────────────── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <motion.div {...fadeUp()} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow">Hardware</span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-surface-900 tracking-tight mt-3">Featured Development Boards</h2>
            </div>
            <Link to="/boards" className="btn-outline text-sm py-2">
              View all boards <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredBoards.map((b, i) => (
              <motion.div
                key={b.id}
                {...fadeUp(i * 0.05)}
                className="card-hover flex flex-col gap-3"
              >
                {/* Board image placeholder */}
                <div className="h-24 bg-surface-50 rounded-lg border border-surface-100 flex items-center justify-center">
                  <CpuIcon className="w-10 h-10 text-surface-300" />
                </div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-surface-900 text-sm leading-tight">{b.name}</h3>
                    <p className="text-xs text-surface-400 mt-0.5">{b.mfr}</p>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
                <span className="badge badge-gray w-fit">
                  {b.category}
                </span>
                <p className="text-xs text-surface-500 font-mono">{b.spec}</p>
                <Link
                  to={`/boards/${b.id}`}
                  className={`mt-auto text-sm text-center rounded-lg py-2 font-medium transition duration-150 ${
                    b.status === 'available'
                      ? 'btn-primary'
                      : 'inline-flex items-center justify-center btn-outline opacity-70'
                  }`}
                >
                  {b.status === 'available' ? 'Reserve Board' : 'Schedule Slot'}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. PLATFORM FEATURES ────────────────────── */}
      <section className="bg-surface-50 py-16 sm:py-24">
        <div className="container-page">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="eyebrow">Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-surface-900 tracking-tight mt-3">Built for Hardware Developers</h2>
            <p className="text-[15px] leading-relaxed text-surface-600 mt-3 max-w-xl mx-auto">
              Every feature is designed around the real workflow of an embedded systems engineer.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformFeatures.map((f, i) => (
              <motion.div key={f.title} {...fadeUp(i * 0.05)} className="card-hover">
                <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 border border-primary-100 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-surface-900 mb-2">{f.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. USE CASES ────────────────────────────── */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="eyebrow">Use Cases</span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-surface-900 tracking-tight mt-3">Who Uses BoardLink</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((u, i) => (
              <motion.div key={u.title} {...fadeUp(i * 0.06)} className="card">
                <h3 className="font-semibold text-surface-900 mb-2">{u.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed mb-4">{u.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {u.tags.map(t => (
                    <span key={t} className="badge badge-blue">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. WHY BOARDLINK ────────────────────────── */}
      <section className="bg-surface-50 py-16 sm:py-24">
        <div className="container-page">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="eyebrow">Comparison</span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-surface-900 tracking-tight mt-3">Why BoardLink over Traditional Approaches</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-5">
            {whyPoints.map((p, i) => (
              <motion.div key={p.title} {...fadeUp(i * 0.06)} className="card flex gap-4 items-start">
                <div className="w-7 h-7 rounded-lg bg-green-50 text-green-600 border border-green-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-surface-900 mb-1">{p.title}</h3>
                  <p className="text-sm text-surface-500 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CTA BAND ─────────────────────────────── */}
      <section className="bg-navy-700 py-16 sm:py-24">
        <div className="container-page text-center">
          <motion.h2 {...fadeUp()} className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-4">
            Ready to access real hardware?
          </motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-[15px] leading-relaxed text-white/60 mb-10 max-w-lg mx-auto">
            Join over 1,480 developers already using BoardLink to build firmware on physical boards from their browser.
          </motion.p>
          <motion.div {...fadeUp(0.1)} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-white text-navy-700 font-medium text-base shadow-xs hover:bg-surface-100 transition duration-150"
            >
              Get Started Free
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg border border-white/30 text-white font-medium text-base hover:bg-white/10 transition duration-150"
            >
              <BookIcon className="w-4 h-4" />
              Read the Docs
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
