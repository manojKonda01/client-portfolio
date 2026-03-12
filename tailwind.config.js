/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0e6ff',
          100: '#e6d4ff',
          200: '#d4b3ff',
          300: '#b399ff',
          400: '#8f70ff',
          500: '#6b47ff',
          600: '#5533ff',
          700: '#4422dd',
          800: '#3311bb',
          900: '#220088',
        },
        accent: {
          50: '#e0f7ff',
          100: '#b3ebff',
          200: '#80deff',
          300: '#4dd2ff',
          400: '#26c8ff',
          500: '#00bfff',
          600: '#0099cc',
          700: '#0077aa',
          800: '#005588',
          900: '#003366',
        },
      },
      backgroundColor: {
        dark: '#0B0F19',
        'dark-secondary': '#1a1f2e',
        'dark-tertiary': '#252d3d',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'blur-in': {
          '0%': { backdropFilter: 'blur(0px)', opacity: '0' },
          '100%': { backdropFilter: 'blur(10px)', opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out',
        'slide-up': 'slide-up 0.6s ease-out',
        'slide-down': 'slide-down 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'blur-in': 'blur-in 0.6s ease-out',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}