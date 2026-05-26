/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14213d',
        paper: '#f7f4ed',
        moss: '#2f6f5e',
        coral: '#d95d39',
        gold: '#f2b84b',
      },
      boxShadow: {
        panel: '0 18px 45px rgba(20, 33, 61, 0.08)',
      },
    },
  },
  plugins: [],
};
