/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#6366f1', // Indigo 500
        'brand-secondary': '#8b5cf6', // Violet 500
        'dark-bg': '#0f172a', // Slate 900
        'card-bg': '#1e293b', // Slate 800
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
