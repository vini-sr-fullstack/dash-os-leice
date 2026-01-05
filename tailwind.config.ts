import type { Config } from 'tailwindcss'
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#6C5CE7',
        'brand-secondary': '#00D1B2',
        'brand-dark': '#0B1020',
        'brand-light': '#f6f8fb',
        'brand-card': '#0E1630'
      }
    },
  },
  plugins: [],
}
export default config
