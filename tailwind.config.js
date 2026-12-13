
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#17243F",
        blue: "#315B99",
        gold: "#B7955B",
        surface: "#F5F7FA",
        muted: "#7B8491",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      maxWidth: {
        site: "1100px",
      },
    },
  },
  plugins: [],
};
