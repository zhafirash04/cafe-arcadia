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
      colors: {
        primary: "var(--color-accent)",
        secondary: "var(--color-accent-2)",
        "bg-light": "var(--color-ink)",
        "bg-dark": "var(--color-paper)",
        "surface-deep": "var(--color-surface-deep)",
        "surface-dark": "var(--color-paper-2)",
        "surface-raised": "var(--color-paper-3)",
        "surface-light": "var(--color-ink)",
        "accent-brown": "var(--color-rule)",
        "text-light": "var(--color-paper)",
        "text-dark": "var(--color-ink)",
        "text-secondary": "var(--color-ink-2)",
        "text-muted": "var(--color-muted)",
        "gold-accent": "var(--color-accent)",
        "accent-ink": "var(--color-accent-ink)",
        rule: "var(--color-rule)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-outlier)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        uncial: ["var(--font-display)", "serif"],
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      boxShadow: {
        soft: "var(--shadow-card)",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s var(--ease-out) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
