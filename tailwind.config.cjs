/** @type {import('tailwindcss').Config} */
module.exports = {
  darkSelector: '.dark',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#09090B',
        'electric-blue': '#3B82F6',
        'electric-blue-light': '#60A5FA',
      }
    }
  },
}
