/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1a1a1a',
          primary: '#ea580c', // Orange burnt untuk makanan
          secondary: '#f5f5f4', // Stone-100 untuk background halus
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Opsional untuk heading mewah
      }
    },
  },
  plugins: [],
}