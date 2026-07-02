import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050509",
        panel: "#0A0A0F",
        line: "rgba(255,255,255,0.10)",
        muted: "#A7A7B7",
        violet: "#7B5CFF",
        blue: "#3AA5FF",
        lavender: "#C4B5FF",
        magenta: "#FF4DDA"
      },
      boxShadow: {
        glow: "0 0 80px rgba(123, 92, 255, 0.32)",
        card: "0 24px 80px rgba(0, 0, 0, 0.55)"
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at center, rgba(123,92,255,0.22), transparent 40%)",
        "hero-grid": "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
        "brand-gradient": "linear-gradient(135deg, #7B5CFF, #3AA5FF 52%, #FF4DDA)"
      }
    }
  },
  plugins: []
};

export default config;
