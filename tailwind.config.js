/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#1B1B1D', raised: '#242427', line: '#3A3A3F' },
        flame: { DEFAULT: '#FF5B1F', dim: '#C9460F' },
        paper: { DEFAULT: '#F3EFE7', mute: '#A8A59E' },
        focus: '#FFD2BF',
      },
      fontFamily: {
        display: ['Anton', 'Arial Narrow', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: { content: '1280px' },
    },
  },
  plugins: [],
}
