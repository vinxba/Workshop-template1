/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#f59e0b',
        midnight: '#020617',
        gold: '#f59e0b',
        'gold-dark': '#d97706',
        navy: '#0b1120',
        'navy-light': '#111827',
        'navy-lighter': '#1e293b',
      },
      boxShadow: {
        glow: '0 0 40px rgba(245, 158, 11, 0.25)',
      },
    },
  },
  theme: {
  extend: {
    keyframes: {
      'subtle-zoom': {
        '0%, 100%': { transform: 'scale(1.02)' },
        '50%': { transform: 'scale(1.06)' },
      }
    }
  }
},
  plugins: [],
};
