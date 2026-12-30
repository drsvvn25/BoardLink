import { Link } from 'react-router-dom';
import {
  ArrowRightIcon, CpuIcon, ChipIcon, ZapIcon, WifiIcon,
} from '../../components/ui/Icons';

const steps = [
  {
    n: 1,
    title: 'Create Your Account',
    desc: 'Sign up with your email address in under a minute. No credit card is required to access the free tier — just a valid email and a password.',
  },
  {
    n: 2,
    title: 'Explore Available Hardware',
    desc: 'Browse the full board catalogue and filter by MCU family, connectivity, flash size, and real-time availability. Each listing shows live session counts and queue depth.',
  },
  {
    n: 3,
    title: 'Reserve a Development Board',
    desc: 'Pick a date, choose a start time, and select a session duration. Reservations are confirmed instantly — no approval queue, no manual scheduling.',
  },
  {
    n: 4,
    title: 'Open Your Remote Workspace',
    desc: 'At your session start time, your browser-based workspace launches automatically with the target board already connected and powered. No SSH keys to configure.',
  },
  {
    n: 5,
    title: 'Connect, Test & Develop',
    desc: 'Flash firmware directly from the workspace IDE, monitor UART serial output in real time, probe GPIO states, and step through code with the integrated debugger.',
  },
  {
    n: 6,
    title: 'Release the Hardware',
    desc: 'When your work is complete, end the session to release the board back into the pool. Your code, logs, and flash images are saved to your account dashboard.',
  },
];

const hardwareCategories = [
  {
    icon: CpuIcon,
    name: 'ESP32 Series',
    desc: 'ESP32-S3, ESP32-C6, ESP32-H2 and classic ESP32 boards from Espressif. Best for Wi-Fi, BLE, and edge-AI workloads.',
    count: '12 boards',
    color: 'text-primary-600 bg-primary-50',
  },
  {
    icon: ChipIcon,
    name: 'STM32 Nucleo',
    desc: 'Cortex-M4 and Cortex-M7 boards from STMicroelectronics with on-board ST-LINK/V3 debugger and 10/100 Ethernet options.',
    count: '8 boards',
    color: 'text-cyan-600 bg-cyan-50',
  },
  {
    icon: ZapIcon,
    name: 'Arduino',
    desc: 'Arduino Uno R4 WiFi, Nano Every, and MKR series boards. Excellent for rapid prototyping and educational projects.',
    count: '10 boards',
    color: 'text-amber-600 bg-amber-50',
  },
  {
    icon: WifiIcon,
    name: 'Raspberry Pi',
    desc: 'Raspberry Pi Pico W and Pico 2 — RP2040 and RP2350 based dual-core ARM Cortex-M0+ and M33 microcontroller boards.',
    count: '6 boards',
    color: 'text-green-600 bg-green-50',
  },
];

export default function HowItWorks() {
  return (
    <div className="bg-surface-50">

      {/* Page header */}
      <section className="bg-navy-700 text-white py-16">
        <div className="container-page text-center">
          <span className="inline-block text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-3">Platform Guide</span>
          <h1 className="text-4xl font-bold mb-4">How BoardLink Works</h1>
          <p className="text-white/60 max-w-xl mx-auto text-lg leading-relaxed">
            Remote access to real microcontrollers in six straightforward steps — from sign-up to live hardware in minutes.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="container-page py-16">
        <div className="max-w-3xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className="card flex gap-5 items-start"
            >
              <div className="w-11 h-11 rounded-full bg-navy-700 text-white flex items-center justify-center font-bold text-base shrink-0">
                {step.n}
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-surface-900 text-lg mb-1.5">{step.title}</h3>
                <p className="text-surface-500 leading-relaxed text-sm">{step.desc}</p>
              </div>
              {/* Connecting line (not last) */}
              {i < steps.length - 1 && (
                <div className="hidden" aria-hidden />
              )}
            </div>
          ))}
        </div>

        {/* Visual connector */}
        <div className="max-w-3xl mx-auto mt-8 flex justify-center">
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-6 py-3">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-green-700">Your firmware is running on physical hardware in the cloud.</span>
          </div>
        </div>
      </section>

      {/* Supported hardware */}
      <section className="bg-white py-16 border-t border-surface-200">
        <div className="container-page">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-primary-600 uppercase tracking-widest">Hardware</span>
            <h2 className="text-3xl font-bold text-surface-900 mt-2">Supported Hardware Categories</h2>
            <p className="text-surface-500 mt-3 max-w-xl mx-auto">
              Every board on the platform is a physical device maintained and replaced by the BoardLink team.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hardwareCategories.map(cat => (
              <div key={cat.name} className="card text-center">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${cat.color}`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-surface-900 mb-1">{cat.name}</h3>
                <span className="inline-block text-xs font-medium text-surface-400 mb-3">{cat.count}</span>
                <p className="text-sm text-surface-500 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-50 py-16 border-t border-surface-200">
        <div className="container-page text-center">
          <h2 className="text-2xl font-bold text-surface-900 mb-3">Ready to get started?</h2>
          <p className="text-surface-500 mb-8 max-w-md mx-auto">
            Create a free account and reserve your first board in under two minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register" className="btn-primary px-8 py-3">
              Create Free Account
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link to="/boards" className="btn-outline px-8 py-3">
              Browse Hardware
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
