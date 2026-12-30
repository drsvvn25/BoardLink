/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ── Keep existing primary so old code still works ── */
        primary: {
          50:  '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        /* ── BoardLink brand palette ── */
        navy: {
          50:  '#f0f4ff',
          100: '#d9e3ff',
          400: '#4a6fa5',
          600: '#1a3a6b',
          700: '#14213D',   /* Primary Navy */
          800: '#0e1a30',
          900: '#080f1e',
          950: '#040a14',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06B6D4',   /* Accent Cyan */
          600: '#0891b2',
        },
        brand: {
          dark:  '#0f172a',
          light: '#F8FAFC',
          navy:  '#14213D',
          blue:  '#2563EB',
          cyan:  '#06B6D4',
        },
        surface: {
          50:  '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'card':  '0 1px 3px rgba(0,0,0,0.04), 0 6px 20px rgba(0,0,0,0.06)',
        'card-md': '0 4px 6px rgba(0,0,0,0.04), 0 16px 32px rgba(0,0,0,0.08)',
        'navy': '0 4px 24px rgba(20,33,61,0.25)',
        'blue': '0 4px 20px rgba(37,99,235,0.35)',
      },
      borderRadius: {
        'xl':  '10px',
        '2xl': '14px',
        '3xl': '20px',
      },
      backgroundImage: {
        'dot-navy': "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.2' fill='%232563eb' fill-opacity='0.09'/%3E%3C/svg%3E\")",
        'grid-navy': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0zM0 0v40h1V0z' fill='%232563eb' fill-opacity='0.06'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' },                              to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 0 rgba(37,99,235,0.35)' }, '50%': { boxShadow: '0 0 0 10px rgba(37,99,235,0)' } },
        shimmer:   { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'slide-up':   'slideUp 0.45s ease-out forwards',
        'slide-down': 'slideDown 0.35s ease-out forwards',
        'float':      'float 3.5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
};
