/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        ibf: {
          bg: "#060913",
          surface: "#0c1222",
          "surface-2": "#101832",
          gold: "#D4AF37",
          "gold-soft": "#E5C158",
          text: "#F5F5F7",
          dim: "#A0AABF",
          faint: "#6B7690"
        }
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Times New Roman", "serif"],
        sans: ["Manrope", "Helvetica Neue", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
