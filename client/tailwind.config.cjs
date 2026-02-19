const path = require('path');

module.exports = {
  // Resolve content paths relative to this config file to avoid CWD issues
  content: [path.join(__dirname, 'index.html'), path.join(__dirname, 'src', '**', '*.{js,ts,jsx,tsx}')],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Poppins', 'Inter', 'sans-serif']
      },
      // Custom color tokens for the project (use as `bg-brand-500`, `text-accent-600`, etc.)
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81'
        },
        accent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#075985',
          800: '#05435c',
          900: '#032f41'
        },
        muted: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1f2937',
          900: '#0f1724'
        }
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up .28s ease-out both'
      }
    }
  },
  plugins: [
    // Ensure custom color tokens produce utilities even if scanner misses them.
    function ({ addUtilities, theme }) {
      const brand = theme('colors.brand');
      const accent = theme('colors.accent');
      const muted = theme('colors.muted');

      const utils = {
        '.bg-brand-500': { backgroundColor: brand['500'] },
        '.bg-brand-600': { backgroundColor: brand['600'] },
        '.bg-brand-700': { backgroundColor: brand['700'] },
        '.text-accent-600': { color: accent['600'] },
        '.bg-accent-600': { backgroundColor: accent['600'] },
        '.bg-accent-700': { backgroundColor: accent['700'] },
        '.bg-muted-100': { backgroundColor: muted['100'] },
        '.bg-muted-700': { backgroundColor: muted['700'] },
        '.text-muted-700': { color: muted['700'] }
      };

      addUtilities(utils, { variants: ['responsive', 'hover'] });
    }
  ]
};