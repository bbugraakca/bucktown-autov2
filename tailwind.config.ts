import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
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
        display: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        "carbon": "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px)",
      },
      boxShadow: {
        "accent-glow": "0 0 30px rgba(230, 57, 18, 0.25)",
        "card-hover": "0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(230, 57, 18, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
