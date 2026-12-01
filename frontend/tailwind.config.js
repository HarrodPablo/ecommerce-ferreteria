/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        petrol: {
          DEFAULT: '#1E3A5F',
          hover: '#162C49',
          dark: '#13243B',
          light: '#2A4E7E',
          50: '#EEF3F8',
          100: '#D8E3EE',
        },
        terracotta: {
          DEFAULT: '#D9532F',
          hover: '#BF4423',
          light: '#E86A47',
          50: '#FDF2EE',
          100: '#F9DDD4',
        },
        whatsapp: {
          DEFAULT: '#16A34A',
          hover: '#15803D',
          light: '#DCFCE7',
        },
        // Legacy aliases kept for untouched /admin pages
        brand: {
          DEFAULT: '#1E3A5F',
          hover: '#162C49',
        },
        dark: {
          base: '#0A0A0A',
          card: '#111111',
          border: '#2D2D2D',
          900: '#1a1a1a',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Roboto', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.05)',
        'card-hover': '0 4px 12px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
