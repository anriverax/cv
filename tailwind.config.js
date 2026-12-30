/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c1b4d",
        cobalt: "#1b45d1",
        deep: "#1230a0",
        aqua: "#3fe3ea",
        sun: "#ffc533",
        sky: "#e6efff",
        foam: "#dcf8f8",
        lilac: "#ebe6ff",
        cream: "#fff2d1"
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"]
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.75rem" },
      boxShadow: { lift: "0 24px 60px -24px rgb(12 27 77 / 0.35)" }
    }
  },
  plugins: []
};
