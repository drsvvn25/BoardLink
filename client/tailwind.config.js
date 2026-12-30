/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ── Keep existing primary so old code still works ── */
        primary: {
          50:  '#f1f5fb',
          100: '#e3eaf6',
          200: '#c6d5ee',
          300: '#9fb5de',
          400: '#6d8dc6',
          500: '#3b6aa8',
          600: '#25558f',
          700: '#1d4474',
          800: '#1b3a62',
          900: '#1a3253',
        },
        /* ── BoardLink brand palette ── */
        navy: {
          50:  '#f2f5f9',
          100: '#e4eaf2',
          400: '#5f7595',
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
          50:  '#FAFBFC',
          100: '#F4F6F8',
          200: '#E7EAEE',
          300: '#D3D8DF',
          400: '#98A2AE',
          500: '#6E7A89',
          600: '#4E5A68',
          700: '#364150',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'xs':      '0 1px 2px rgba(16,24,40,0.04)',
        'sm':      '0 1px 2px rgba(16,24,40,0.05)',
        'card':    '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.03)',
        'card-md': '0 2px 4px rgba(16,24,40,0.05), 0 4px 12px rgba(16,24,40,0.05)',
        'navy':    '0 2px 8px rgba(20,33,61,0.18)',
        'blue':    '0 1px 2px rgba(37,99,235,0.16)',
      },
      borderRadius: {
        'xl':  '10px',
        '2xl': '12px',
        '3xl': '16px',
      },
      backgroundImage: {
        'dot-navy': "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1.2' fill='%232563eb' fill-opacity='0.09'/%3E%3C/svg%3E\")",
        'grid-navy': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v1H0zM0 0v40h1V0z' fill='%232563eb' fill-opacity='0.06'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' },                              to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(8px)' },  to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out forwards',
        'slide-up':   'slideUp 0.35s cubic-bezier(0.22,1,0.36,1) forwards',
        'slide-down': 'slideDown 0.25s cubic-bezier(0.22,1,0.36,1) forwards',
      },
    },
  },
  plugins: [],
};
