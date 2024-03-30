/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      fontFamily: {},
      colors: {
        background: {
          DEFAULT: '#FDFDFD',
        },
        primary: {
          DEFAULT: '#181830',
          Variant: '#5C60D6',
        },
        secondary: {
          DEFAULT: '#6FC4D1',
          variant: '#559FE0',
        },
        placeholder: {
          DEFAULT: '#ACACAC',
        },
        success: {
          DEFAULT: '#2BAC47',
        },
        error: {
          DEFAULT: '#CE0700',
        },
        Grey: {
          900: '#16161D',
          500: '#6E6E91',
        },
      },

      boxShadow: {
        // btn: '0px 4px 4px 0px #0E0E0E29',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
    require('tailwind-scrollbar-hide'),
  ],
};
