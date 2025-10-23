/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F1724",
        teal: "#06B6D4",
        coral: "#FF7A59",
        soft: "#F8FAFC",
        darkbg: "#0B0F19",
        darktext: "#E2E8F0",
        darkcard: '#2d2d2d',
         darkmuted: '#a3a3a3',
         darkborder: '#404040',  
      },
      fontFamily: {
      sans: ['Outfit', 'sans-serif'],
    },
    },
  },
  plugins: [],
};
