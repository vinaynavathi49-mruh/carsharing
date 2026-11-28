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
        dark: {
          950: '#08080B',
          925: '#0B0B0F',
          900: '#0E0E12',
          850: '#131318',
          800: '#191920',
          700: '#24242C',
          600: '#3A3A44',
          500: '#52525B',
        },
        cyan: {
          300: '#F8D48A',
          400: '#F0B549',
          500: '#DE9C2F',
          600: '#B97F1F',
          700: '#8F6218',
          900: '#3B2A12',
        },
        accent: {
          gold: '#F0B549',
          champagne: '#F8D48A',
          indigo: '#6366F1',
          purple: '#8B5CF6',
          emerald: '#34D399',
          amber: '#E08E2D',
          rose: '#F43F5E',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 30px -6px rgba(240, 181, 73, 0.4)',
        'glow-indigo': '0 0 25px -5px rgba(99, 102, 241, 0.35)',
        'glow-subtle': '0 10px 40px -12px rgba(0, 0, 0, 0.7)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'card': '0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 60px -30px rgba(0,0,0,0.8)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.06) inset, 0 32px 80px -32px rgba(240,181,73,0.18), 0 24px 60px -30px rgba(0,0,0,0.85)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
        outlet: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'marquee': 'marquee 32s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        'glow-pulse': 'glowPulse 3.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      }
    },
  },
  plugins: [],
}