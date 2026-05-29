/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        ink: {
          50:  '#f7f7f8',
          100: '#eeeef0',
          200: '#d9d9de',
          300: '#b8b8c0',
          400: '#8e8e98',
          500: '#6b6b76',
          600: '#4d4d57',
          700: '#33333b',
          800: '#1f1f25',
          900: '#0f0f12',
        },
        brand: {
          indigo:  '#6366f1',
          violet:  '#8b5cf6',
          pink:    '#ec4899',
          rose:    '#f43f5e',
          amber:   '#f59e0b',
          teal:    '#14b8a6',
          sky:     '#0ea5e9',
        },
        pastel: {
          peach:    '#ffe8dc',
          lavender: '#ede9fe',
          mint:     '#d1fae5',
          sky:      '#dbeafe',
          rose:     '#fce7f3',
          butter:   '#fef3c7',
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 45%, #ec4899 100%)',
        'brand-soft': 'linear-gradient(135deg, #ede9fe 0%, #fce7f3 50%, #ffe8dc 100%)',
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(15,15,18,0.06)',
        'soft-lg': '0 4px 12px rgba(0,0,0,0.05), 0 24px 48px rgba(15,15,18,0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'blob': 'blob 18s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(20px,-30px) scale(1.05)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.95)' },
        }
      }
    },
  },
  plugins: [],
}
