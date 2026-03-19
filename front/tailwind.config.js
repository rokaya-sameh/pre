// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",          // include your main HTML file
    "./src/**/*.{js,jsx,ts,tsx}"  // include all JS/TS/JSX/TSX files in src
  ],
  theme: {
    extend: {},   // optional: add custom colors, spacing, fonts here
  },
  plugins: [],    // optional: add Tailwind plugins here
};