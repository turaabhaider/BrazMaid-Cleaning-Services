/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        champagne: "#D8C6A5",
        linen: "#F5F1E9",
        forest: "#164B3B",
        ink: "#202A25",
        slateMuted: "#777D77",
        hairline: "#E8E5DE",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Manrope'", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 60px -24px rgba(22, 75, 59, 0.18)",
        card: "0 14px 36px -18px rgba(32, 42, 37, 0.14)",
      },
    },
  },
  plugins: [],
};