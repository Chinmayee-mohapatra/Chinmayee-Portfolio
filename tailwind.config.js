/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      canvas: "#F5F6F8",
      paper: "#FFFFFF",
      ink: "#141B2D",
      slate: "#556070",
      line: "#DCE0E7",
      cobalt: "#2C4BC0",
      "cobalt-soft": "#E9EDFB",
    },
    fontFamily: {
      sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      display: ['"IBM Plex Sans Condensed"', '"IBM Plex Sans"', "sans-serif"],
    },
    extend: {
      maxWidth: {
        page: "68rem",
        prose: "62ch",
      },
    },
  },
  plugins: [],
};
