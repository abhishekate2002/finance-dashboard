/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // Adjust paths based on your project structure
  ],
  theme: {
    extend: {
      colors: {
        'custom-dark': '#1a202c', // Dark mode background
      },
    },
  },
  plugins: [],
  darkMode: 'class', // Enable class-based dark mode
};