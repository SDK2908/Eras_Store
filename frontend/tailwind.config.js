/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
theme: {
  extend: {
    fontFamily: {
      debut: ["Satisfy", "cursive"],
      fearless: ["Montserrat", "sans-serif"],
      speaknow: ["Playfair Display", "serif"],
      red: ["Oswald", "sans-serif"],
      nineteen89: ["Permanent Marker", "cursive"],
      reputation: ["serif"], // will override if you import Old English
      lover: ["Satisfy", "cursive"],
      folklore: ["IM Fell DW Pica", "serif"],
      midnights: ["Inter", "sans-serif"],
      ttpd: ["Libre Baskerville", "serif"],
      showgirl: ["Playfair Display", "serif"],
    },
  },
},
  plugins: [require("daisyui")],
};