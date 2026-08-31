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
        rail: {
          bg: '#08111F',
          primary: '#0B1F3A',
          card: '#132238',
          cardHover: '#1B2D4A',
          secondary: '#2563EB',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
          accentGreen: '#00D26A',
          cyan: '#06B6D4',
          purple: '#8B5CF6',
          border: 'rgba(255, 255, 255, 0.08)',
          borderGlow: 'rgba(37, 99, 235, 0.3)',
          textMain: '#F8FAFC',
          textMuted: '#94A3B8',
          textDark: '#64748B',
        }
      },
      borderRadius: {
        'xl2': '20px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'blue-glow': '0 0 20px rgba(37, 99, 235, 0.35)',
        'green-glow': '0 0 20px rgba(34, 197, 94, 0.35)',
        'red-glow': '0 0 20px rgba(239, 68, 68, 0.35)',
        'card-glow': '0 4px 20px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'train-dash': 'dash 20s linear infinite',
        'radar-sweep': 'sweep 4s linear infinite',
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: '-100' }
        },
        sweep: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        }
      }
    },
  },
  plugins: [],
}
