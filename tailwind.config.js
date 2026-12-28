/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf2f2',
          100: '#fce7e7',
          200: '#f8d7d7',
          300: '#f4c1c1',
          400: '#f09a9a',
          500: '#e57373',
          600: '#d35454',
          700: '#b73c3c',
          800: '#993030',
          900: '#7e2a2a',
        },
        cream: '#fdfbf9',
        blush: '#f8e8e8',
        lavender: '#efeaf6',
        berry: '#a83c56',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [],
}