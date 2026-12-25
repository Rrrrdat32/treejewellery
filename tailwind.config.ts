import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Tree Jewels palette, taken from the logo
        forest: { DEFAULT: "#3B6E24", light: "#5E8F43" },
        moss: { DEFAULT: "#2F4F19", deep: "#243D13" },
        bark: { DEFAULT: "#6E3F19", light: "#8C5A2E" },
        gold: { DEFAULT: "#C9963B", light: "#E3C48A", dark: "#A87A2A" },
        sage: { DEFAULT: "#E9EEDF", deep: "#D6E0C7" },
        cream: { DEFAULT: "#FAF8F4", deep: "#F2EEE5" },
        ink: { DEFAULT: "#1E1C1A", soft: "#34302C" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.32em",
      },
      maxWidth: {
        site: "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
