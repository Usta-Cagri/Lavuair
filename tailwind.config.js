/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: {
          light: '#f8fafc', // slate-50
          dark: '#0f172a', // slate-900
        },
        surface: {
          light: '#ffffff',
          dark: '#1e293b', // slate-800
        },
        primary: {
          light: '#3b82f6', // blue-500
          dark: '#60a5fa', // blue-400
        }
      }
    },
  },
  plugins: [],
}
