import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cocoa: {
          DEFAULT: '#2E0E0E',
          900: '#1A0808',
          800: '#260C0C',
          700: '#3A1414',
          600: '#4A1C1A',
        },
        gold: {
          DEFAULT: '#D4A93C',
          dark: '#C99A3D',
          light: '#E8C766',
          deep: '#A8842C',
        },
        ivory: {
          DEFAULT: '#F5EAD8',
          dim: '#E6D7BE',
        },
        wood: '#5C3A28',
      },
      fontFamily: {
        heading: ['"Cormorant SC"', '"Cormorant"', 'serif'],
        display: ['"Cormorant"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      boxShadow: {
        glow: '0 0 32px rgba(212, 169, 60, 0.35)',
        'glow-sm': '0 0 18px rgba(212, 169, 60, 0.3)',
        soft: '0 24px 60px -20px rgba(0,0,0,0.7)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,169,60,0.45)' },
          '50%': { boxShadow: '0 0 24px 6px rgba(212,169,60,0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
