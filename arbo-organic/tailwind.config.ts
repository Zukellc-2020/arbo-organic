import type { Config } from "tailwindcss";

// Palette taken directly from the Arbo Organic brand sheet.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#19311A", 700: "#234425", 600: "#2F5A31", 50: "#E8EDE6" },
        ink: { DEFAULT: "#1E1E1C", soft: "#4A4A45", muted: "#77766F" },
        cotton: { DEFAULT: "#ECE4D8", dark: "#E2D8C8" },
        sand: { DEFAULT: "#C9AE8F", dark: "#B39776" },
        cream: "#F8F5EF",
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
      },
      letterSpacing: { label: "0.28em" },
      keyframes: {
        "slide-in": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
      },
      animation: {
        "slide-in": "slide-in 0.28s cubic-bezier(0.2, 0.8, 0.2, 1)",
        "fade-in": "fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
