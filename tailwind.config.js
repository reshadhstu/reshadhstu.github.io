/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cy: '#00f0ff', mg: '#ff2bd6', vi: '#8b5cff', ye: '#ffd84d', gr: '#39ff88',
        ink: '#05040a', mu: '#93a4b8',
      },
      fontFamily: {
        display: ['Orbitron', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
