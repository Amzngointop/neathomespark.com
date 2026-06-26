import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#3a7d44",
        "accent-hover": "#2e6437",
        muted: "#767676",
        "warm-bg": "#f5f5f0",
        "quickpicks-bg": "#f0f0eb",
        "text-secondary": "#555555",
        "text-tertiary": "#888888",
        "border-light": "#e8e8e4",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
