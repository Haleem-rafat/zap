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
      fontFamily: {},
      colors: {
        background: {
          DEFAULT: '#FDFDFD',
        },
        primary: {
          DEFAULT: '#10002E',
          Variant: '#311782',
        },
        secondary: {
          DEFAULT: '#5E5DEC',
          variant: '#CEDDEF',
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
