import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0B0B0D",
        panel: "#15151A",
        card: "#1C1C22",
        border: "#2A2A31",
        accent: {
          DEFAULT: "#E63912",
          hover: "#FF5A2C",
        },
        steel: "#9097A1",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
