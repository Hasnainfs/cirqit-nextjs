import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        navy: {
          DEFAULT: "#0a1628",
          light: "#1a2d5a",
        },
        blue: {
          primary: "#2563eb",
          hover: "#1a47b8",
          light: "#3b82f6",
          subtle: "rgba(37,99,235,0.08)",
        },
        teal: {
          DEFAULT: "#0891b2",
          light: "#06b6d4",
        },
        gold: {
          DEFAULT: "#d97706",
          light: "#f59e0b",
        },
        surface: {
          DEFAULT: "#f0f4ff",
          light: "#e8eeff",
        },
        code: "#0f1923",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15,23,42,.08), 0 4px 16px rgba(15,23,42,.06)",
        "card-hover": "0 4px 24px rgba(15,23,42,.12), 0 1px 3px rgba(15,23,42,.06)",
        strong: "0 20px 60px rgba(15,23,42,.15), 0 4px 16px rgba(15,23,42,.08)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        ticker: {
          "0%": { transform: "translateX(100vw)" },
          "100%": { transform: "translateX(-100%)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease both",
        "fade-up-1": "fadeUp 0.5s 0.08s ease both",
        "fade-up-2": "fadeUp 0.5s 0.15s ease both",
        "fade-up-3": "fadeUp 0.5s 0.22s ease both",
        "fade-up-4": "fadeUp 0.6s 0.3s ease both",
        blink: "blink 1.4s infinite",
        ticker: "ticker 65s linear infinite",
        "slide-in": "slideIn 0.2s ease",
      },
    },
  },
  plugins: [],
};

export default config;
