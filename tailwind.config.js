/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paita-red': '#CC0000',
        'paita-green': '#4CAF50',
      }
    },
  },
  plugins: [],
}