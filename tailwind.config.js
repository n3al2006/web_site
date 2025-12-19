/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#C5A059',
        'gold-light': '#E5C585',
        'obsidian': '#080808',
        'charcoal': '#121212',
        'slate-dark': '#1E293B',
      },
      fontFamily: {
        'sacred': ['"Cinzel"', 'serif'],
        'elegant': ['"Cormorant Garamond"', 'serif'],
        'modern': ['"Montserrat"', 'sans-serif'],
      },
      animation: {
        'flicker': 'flicker 3s infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 1s ease-out forwards',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.8, transform: 'scale(0.98)' },
          '25%': { opacity: 0.9, transform: 'skewX(1deg)' },
          '75%': { opacity: 0.9, transform: 'skewX(-1deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
