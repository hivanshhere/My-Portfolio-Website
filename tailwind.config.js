/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        ink: "#05070d",
        panel: "#0b111d",
        line: "#1b2a3e",
        cyan: "#24d3ee",
        blue: "#4f8cff",
      },
      boxShadow: {
        glow: "0 20px 80px rgba(36, 211, 238, 0.12)",
      },
    },
  },
  plugins: [],
};
