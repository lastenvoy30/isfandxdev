export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        satoshi: ["Satoshi", "sans-serif"],
        instrument: ["Instrument Sans", "sans-serif"],
        playfair: ["Playfair Display", "serif"], 
      },
    },
  },

  plugins: [],
};