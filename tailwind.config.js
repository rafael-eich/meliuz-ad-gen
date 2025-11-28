/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        meliuz: {
          pink: '#E40046', // Primary (Pink)
          orange: '#FF6F00', // Secondary/Action
          light: '#FCE4EC', // Light pink background
        }
      }
    },
  },
  plugins: [],
}
