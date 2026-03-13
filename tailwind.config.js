/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#08080F',
        bg2: '#0F0F1A',
        bg3: '#16162A',
        lime: '#C8FF00',
        coral: '#FF3D57',
        cyan: '#00E5FF',
        purple: '#7B5CFF',
        muted: '#6B6A80',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['Instrument Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
