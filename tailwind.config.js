/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spider-red': '#E23636',
        'spider-blue': '#013896',
        'spider-dark': '#1a1a1a',
        'spider-light': '#f8f8f8',
      },
      fontFamily: {
        'comic': ['Bangers', 'cursive'],
        'sans': ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

