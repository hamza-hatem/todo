/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./app.js"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#FAFAFA", dark: "#0F0F0F" },
        surface: { DEFAULT: "#ECECEC", dark: "#1B1B1B" },
        border: { DEFAULT: "#DEDEDE", dark: "#2A2A2A" },
        primary: { DEFAULT: "#111111", dark: "#F5F5F5" },
        secondary: { DEFAULT: "#6B6B6B", dark: "#A0A0A0" },
        muted: { DEFAULT: "#9A9A9A", dark: "#707070" },
        accent: { DEFAULT: "#1A1A1A", dark: "#F5F5F5" },
      },
    },
  },
  plugins: [],
};
