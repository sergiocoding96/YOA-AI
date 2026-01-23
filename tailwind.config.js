/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#84BD00',
          bright: '#84BD00',
          dark: '#007B5F',
          50: '#f3fbe8',
          100: '#e4f7cc',
          200: '#c9ef9e',
          300: '#a8e366',
          400: '#84BD00',
          500: '#6fa300',
          600: '#5a8400',
          700: '#456500',
          800: '#304600',
          900: '#1b2700',
        },
        secondary: {
          DEFAULT: '#007B5F',
          50: '#e6f7f3',
          100: '#b3e8db',
          200: '#80d9c3',
          300: '#4dcaab',
          400: '#1abc94',
          500: '#007B5F',
          600: '#006b52',
          700: '#005a45',
          800: '#004a38',
          900: '#003a2b',
        },
        accent: {
          DEFAULT: '#00D67F',
          50: '#e6fcf3',
          100: '#b3f7dc',
          200: '#80f2c5',
          300: '#4dedae',
          400: '#1ae897',
          500: '#00D67F',
          600: '#00b86e',
          700: '#009a5c',
          800: '#007c4a',
          900: '#005e38',
        },
        neutral: {
          DEFAULT: '#A2AAAD',
          50: '#f7f8f8',
          100: '#ebeced',
          200: '#d4d7d9',
          300: '#bcc1c3',
          400: '#A2AAAD',
          500: '#8a9295',
          600: '#717a7d',
          700: '#596165',
          800: '#41494d',
          900: '#293035',
        },
        background: {
          DEFAULT: '#0a0a0a',
          dark: '#050505',
          light: '#1a1a1a',
        },
        glass: {
          bg: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px rgba(132, 189, 0, 0.5), 0 0 10px rgba(132, 189, 0, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(132, 189, 0, 0.8), 0 0 40px rgba(132, 189, 0, 0.5)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #84BD00 0%, #007B5F 50%, #00D67F 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
