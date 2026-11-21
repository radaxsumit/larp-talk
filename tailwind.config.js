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
          bg: '#0A0D0F',
          surface: '#12161A',
          card: 'rgba(255, 255, 255, 0.035)',
          border: 'rgba(200, 210, 230, 0.1)',
          ink: '#E8ECF0',
          muted: 'rgba(232, 236, 240, 0.65)',
          accent: '#7C6AE8',
          accentHover: '#9B8DF0',
          cyan: '#6ABED8',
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
        'accent-glow': '0 0 32px -4px rgba(124, 106, 232, 0.4)',
        'cyan-glow': '0 0 28px -2px rgba(106, 190, 216, 0.35)',
      }
    },
  },
  plugins: [],
}
