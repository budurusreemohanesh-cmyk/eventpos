/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#E2E8F0',
          200: '#CBD5E1',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
        accent: {
          DEFAULT: '#D97706',
          light: '#FEF3C7',
          dark: '#B45309',
        },
        success: {
          DEFAULT: '#15803D',
          light: '#DCFCE7',
          dark: '#166534',
        },
        danger: {
          DEFAULT: '#DC2626',
          light: '#FEE2E2',
        },
        surface: '#F8FAFC',
        muted: '#E2E8F0',
        border: '#CBD5E1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0,0,0,0.05)',
        modal: '0 25px 60px rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.1)',
        'card-dark': '0 4px 20px rgba(0,0,0,0.2)',
      },
      animation: {
        'slide-up': 'slideUp 0.25s ease',
        'fade-in': 'fadeIn 0.2s ease',
        'confetti-fall': 'confettiFall 2.5s ease-in forwards',
        'pulse-dot': 'pulseDot 2s infinite',
      },
      keyframes: {
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        confettiFall: {
          to: { transform: 'translateY(105vh) rotate(720deg)', opacity: '0' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      maxWidth: {
        layout: '1200px',
      },
      spacing: {
        '4.5': '1.125rem',
        18: '72px',
      },
    },
  },
  plugins: [],
}
