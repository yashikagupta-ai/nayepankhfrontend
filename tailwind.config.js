/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#eefcfb',
          100: '#d2f6f4',
          200: '#a7ece7',
          300: '#72dad3',
          400: '#3cbdb5',
          500: '#00A19B', // Primary Mint Teal
          600: '#00837e',
          700: '#026966',
          800: '#075452',
          900: '#0b4544',
          950: '#032a2a',
        },
        cream: {
          50: '#faf9f6',
          100: '#f3f0e9',
          200: '#E4DDD3', // Secondary Soft Ice Latte
          300: '#cfc4b4',
          400: '#b4a28f',
          500: '#9b8672',
          600: '#846f5e',
          700: '#6e5a4d',
          800: '#5a4940',
          900: '#4a3d36',
          950: '#27201c',
        },
        charcoal: '#1A1A1A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 5px rgba(0, 161, 155, 0.4))' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 20px rgba(0, 161, 155, 0.8))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
