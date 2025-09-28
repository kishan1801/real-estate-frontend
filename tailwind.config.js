/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f8ff',
          100: '#e8efff',
          500: '#4750d8',
          700: '#3b3ec0'
        }
      }
    }
  },
  safelist: [
    'bg-brand-500', 'text-brand-500'
  ],
  plugins: []
};
