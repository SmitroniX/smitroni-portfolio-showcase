/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        monument: ['"Anton"', 'Impact', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        jp: ['"Noto Serif JP"', 'serif'],
      },
      colors: {
        obsidian: '#090C12',
        steel: '#141923',
        mist: '#6D747E',
        vermilion: '#FF4500',
        ember: '#FF6A1A',
        gold: '#F5A623',
        crimson: '#B81D13',
      },
    },
  },
  plugins: [],
};
