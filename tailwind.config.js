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
        unprompted: {
          bg: '#0B0E0D',
          surface: '#141A18',
          card: 'rgba(255, 255, 255, 0.035)',
          border: 'rgba(244, 232, 214, 0.1)',
          ink: '#F4E8D6',
          muted: 'rgba(244, 232, 214, 0.65)',
          accent: '#C47A4A',
          accentHover: '#E0925C',
          cyan: '#6FC3D8',
          crimson: '#E05D5D',
          emerald: '#5CB88A',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'accent-glow': '0 0 28px -2px rgba(196, 122, 74, 0.35)',
        'cyan-glow': '0 0 28px -2px rgba(111, 195, 216, 0.35)',
      }
    },
  },
  plugins: [],
}