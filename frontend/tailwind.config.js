/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        shell: "#f7f9fc",
        aurora: "#0b76e1",
        signal: "#0b76e1",
        alarm: "#ff6b6b",
        glow: "#0b76e1",
      },
      boxShadow: {
        panel: "0 10px 30px rgba(11,18,32,0.06)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(103,164,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(103,164,255,0.08) 1px, transparent 1px)",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
