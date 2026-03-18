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
        "bg-deep": "#0f0b09",
        "bg-section": "#1a1210",
        "bg-card": "#2d1f18",
        "accent-amber": "#d4a574",
        "accent-gold": "#c8956c",
        "text-primary": "#f5efe8",
        "text-muted": "#a89585",
        "border-warm": "#3d2b1f",
        "strip-bg": "#2a1c13",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-instrument-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-18px) rotate(5deg)" },
          "66%": { transform: "translateY(-8px) rotate(-3deg)" },
        },
        drift: {
          "0%": { transform: "translateX(0px) translateY(0px) rotate(0deg)" },
          "25%": { transform: "translateX(8px) translateY(-12px) rotate(8deg)" },
          "50%": { transform: "translateX(-5px) translateY(-20px) rotate(-5deg)" },
          "75%": { transform: "translateX(12px) translateY(-8px) rotate(12deg)" },
          "100%": { transform: "translateX(0px) translateY(0px) rotate(0deg)" },
        },
        "fall-gentle": {
          "0%": { transform: "translateY(-8px) rotate(-5deg)", opacity: "0.6" },
          "50%": { transform: "translateY(8px) rotate(5deg)", opacity: "1" },
          "100%": { transform: "translateY(-8px) rotate(-5deg)", opacity: "0.6" },
        },
        "pulse-dot": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.6)", opacity: "0.5" },
        },
      },
      animation: {
        float: "float var(--duration, 6s) ease-in-out infinite",
        drift: "drift var(--duration, 8s) ease-in-out infinite",
        "fall-gentle": "fall-gentle 2.5s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
