/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          50: '#f0fffe',
          100: '#ccfffe',
          200: '#99fffd',
          300: '#52f9f4',
          400: '#00e5e0',
          500: '#00ccc6',
          600: '#00a3a0',
          700: '#008280',
          800: '#006866',
          900: '#005655',
        },
        neon: {
          blue: '#00d4ff',
          green: '#00ff88',
          red: '#ff3366',
          yellow: '#ffcc00',
          purple: '#8b5cf6',
          orange: '#ff6b35',
        },
        dark: {
          900: '#020408',
          800: '#060d14',
          700: '#0a1628',
          600: '#0e1f3d',
          500: '#122552',
          400: '#1a3a6b',
          300: '#1e4080',
        }
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)",
        'cyber-gradient': 'linear-gradient(135deg, #020408 0%, #060d14 50%, #0a1628 100%)',
        'glow-gradient': 'radial-gradient(ellipse at center, rgba(0,212,255,0.15) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 4s linear infinite',
        'counter': 'counter 1s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.4s ease-out',
        'data-flow': 'dataFlow 3s linear infinite',
        'border-flow': 'borderFlow 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0,212,255,0.3), 0 0 10px rgba(0,212,255,0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0,212,255,0.6), 0 0 40px rgba(0,212,255,0.3)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        dataFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        borderFlow: {
          '0%, 100%': { borderColor: 'rgba(0,212,255,0.3)' },
          '50%': { borderColor: 'rgba(0,212,255,0.8)' },
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'cyber': '0 0 20px rgba(0,212,255,0.3), inset 0 0 20px rgba(0,212,255,0.05)',
        'neon-green': '0 0 20px rgba(0,255,136,0.3)',
        'neon-red': '0 0 20px rgba(255,51,102,0.3)',
        'neon-blue': '0 0 20px rgba(0,212,255,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 0 1px rgba(0,212,255,0.2)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.6), 0 0 20px rgba(0,212,255,0.3)',
      }
    },
  },
  plugins: [],
};
