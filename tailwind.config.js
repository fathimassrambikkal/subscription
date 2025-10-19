/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     colors: {
  lavender: "#E6E6FA",
  paleLavender: "#F7F5FF",
  warmWhite: "#FFF9F2",
},

    },
  },
  plugins: [],
}