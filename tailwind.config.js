/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        codedex: {
          'bg': '#0a0a0f',
          'gold': '#f5c542',
          'gold-dark': '#f5a623',
          'card-bg': '#111827',
          'purple-dark': '#2d1b69',
          'purple-light': '#6b21a8',
          'white': '#ffffff',
          'black': '#000000',
        },
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'clean': ['"Inter"', 'system-ui', 'sans-serif'],
        'sans': ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slide-in 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(245, 197, 66, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(245, 197, 66, 0)' },
        },
        'slide-in': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(245, 197, 66, 0.3)',
        'glow-gold-lg': '0 0 30px rgba(245, 197, 66, 0.5)',
        'glow-purple': '0 0 20px rgba(107, 33, 168, 0.2)',
      },
    },
  },
  plugins: [],
};
