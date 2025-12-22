/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
        brand: {
          light: "#A3D8FF",
          DEFAULT: "#1E90FF",
          dark: "#005BBB",
        },
        accent: "#005bbb",
            accent1: "#FF6B6B",

        
      },
    },
  },
  plugins: [],
};
