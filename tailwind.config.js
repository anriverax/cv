/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0a1433",
        dusk: "#14234f",
        ice: "#eef2fb",
        mist: "#b9c6e8",
        coral: "#ff7d4d"
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
