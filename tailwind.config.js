/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#006C67',
        accent: '#FFB703',
        'bg-cream': '#FFF8E1',
      },
    },
  },
  plugins: [],
}
