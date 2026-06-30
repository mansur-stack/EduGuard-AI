/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f0eeff',
          100: '#e4e0ff',
          200: '#cdc5ff',
          300: '#b09bff',
          400: '#9069ff',
          500: '#7c6ef7',
          600: '#6a4fe8',
          700: '#5a3dd0',
          800: '#4a30aa',
          900: '#3d2a87',
          950: '#241966',
        },
        teal: {
          400: '#5af0c4',
          500: '#36e5af',
          600: '#1dd49a',
        },
        surface: {
          950: '#07080f',
          900: '#0a0b14',
          800: '#0e0f1c',
          700: '#111222',
          600: '#151627',
          500: '#181929',
          400: '#1e1f30',
          300: '#252638',
          200: '#2a2b3d',
          100: '#363749',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #7c6ef7, #5af0c4)',
        'gradient-dark': 'linear-gradient(135deg, #0a0b14, #111222)',
        'gradient-card': 'linear-gradient(135deg, rgba(124,110,247,0.08), rgba(90,240,196,0.03))',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(124,110,247,0.2) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px rgba(124,110,247,0.3)' },
          to:   { boxShadow: '0 0 40px rgba(124,110,247,0.6)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
      },
      boxShadow: {
        'brand': '0 0 30px rgba(124,110,247,0.3)',
        'brand-lg': '0 0 60px rgba(124,110,247,0.4)',
        'glow-sm': '0 0 15px rgba(124,110,247,0.25)',
        'glow': '0 0 30px rgba(124,110,247,0.35)',
        'glow-lg': '0 0 60px rgba(124,110,247,0.45)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(124,110,247,0.2)',
        'glass': '0 8px 32px rgba(0,0,0,0.3)',
        'inner-brand': 'inset 0 1px 0 rgba(124,110,247,0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
