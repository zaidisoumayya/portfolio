/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#EC4899',
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          800: '#9D174D',
          900: '#831843',
        },
        accent: '#F9A8D4',
        dark: '#111827',
        surface: {
          light: '#FFFFFF',
          dark: '#0B0B12',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'pink-gradient': 'linear-gradient(135deg, #EC4899 0%, #F9A8D4 50%, #FDF2F8 100%)',
        'pink-radial': 'radial-gradient(circle at 20% 20%, rgba(236,72,153,0.25), transparent 40%), radial-gradient(circle at 80% 0%, rgba(249,168,212,0.3), transparent 35%), radial-gradient(circle at 50% 100%, rgba(236,72,153,0.15), transparent 40%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(236, 72, 153, 0.35)',
        card: '0 10px 40px -10px rgba(236, 72, 153, 0.25)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 12s infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
    },
  },
  plugins: [],
}
