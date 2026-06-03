/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        beauty: {
          50: '#fdf6f6',
          100: '#fbebeb',
          200: '#f8d7da', // Pastel Pink
          300: '#efb1b6',
          400: '#e38890',
          500: '#c58b95', // Rose Gold
          600: '#b76e79', // Rose Gold Accent
          700: '#9d525d',
          850: '#ead7c3', // Nude Beige
          900: '#dfc2a6',
          950: '#231517',
        },
        roseGold: {
          50: '#fbf7f8',
          100: '#f6eff0',
          200: '#ebdbdd',
          300: '#d7bcc0',
          400: '#bc969c',
          500: '#a3747b',
          600: '#b76e79', // Rose gold
          700: '#754b51',
          800: '#533539',
          900: '#321f22',
        },
        gold: {
          50: '#fbf9f1',
          100: '#f4f0db',
          200: '#e8dead',
          300: '#d9c677',
          400: '#caa849',
          500: '#b68f30',
          600: '#a17826',
          700: '#d4af37', // Luxurious Gold
          800: '#64421b',
          900: '#3c2512',
        },
        primary: {
          50: '#fdf6f6',
          100: '#fbebeb',
          200: '#f8d7da',
          300: '#efb1b6',
          400: '#e38890',
          500: '#b76e79',
          600: '#9d525d',
          700: '#843f49',
          800: '#6c323a',
          900: '#56252b',
          950: '#301014',
        },
        accent: {
          400: '#dfc2a6',
          500: '#ead7c3',
          600: '#c58b95',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        dark: {
          50: '#fbfbfb',
          100: '#f5f5f5',
          800: '#1e1e1e',
          850: '#161616',
          900: '#121212',
          950: '#0a0a0a',
        },
        glass: 'rgba(255,255,255,0.03)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Playfair Display', 'Syne', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #121212 0%, #231517 50%, #121212 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
        'glow-gradient': 'radial-gradient(ellipse at center, rgba(183,110,121,0.15) 0%, transparent 70%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          from: { boxShadow: '0 0 15px rgba(183,110,121,0.2)' },
          to: { boxShadow: '0 0 30px rgba(183,110,121,0.5), 0 0 60px rgba(183,110,121,0.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(183,110,121,0.2)',
        'glow-md': '0 0 30px rgba(183,110,121,0.3)',
        'glow-lg': '0 0 50px rgba(183,110,121,0.4)',
        'glow-gold': '0 0 30px rgba(212,175,55,0.25)',
        'glow-pink': '0 0 30px rgba(248,215,218,0.2)',
        'card': '0 10px 30px -10px rgba(0,0,0,0.5)',
        'card-hover': '0 20px 40px -15px rgba(0,0,0,0.7), 0 0 25px rgba(183,110,121,0.1)',
        'luxury': '0 20px 50px rgba(0, 0, 0, 0.3)',
      },
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [],
};
