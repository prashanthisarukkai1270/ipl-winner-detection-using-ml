/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ipl-blue': '#0A1A3A',
        'ipl-light-blue': '#1A365D',
        'ipl-gold': '#D4A017',
        'ipl-light-gold': '#F2C94C',
      }
    },
  },
  plugins: [],
}
