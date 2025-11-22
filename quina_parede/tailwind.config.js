/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cinema-black': '#0a0a0a',
        'cinema-graphite': '#1a1a1a',
        'cinema-bordeaux': '#2d1b1e',
        'cinema-warm-white': '#f5f3f0',
        'cinema-gold': '#d4af37',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'flicker': 'flicker 0.15s infinite',
        'fade-in': 'fadeIn 0.6s ease-in',
        'projector': 'projector 3s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        projector: {
          '0%, 100%': { opacity: '0.95' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
}


