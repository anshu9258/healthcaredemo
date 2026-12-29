import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: v("brand"),
        "brand-dark": v("brand-dark"),
        "brand-soft": v("brand-soft"),
        ink: "#0d1b2a",
        muted: "#5b6b7c",
        line: "#e4eaf0",
      },
      boxShadow: { card: "0 10px 40px -18px rgb(13 27 42 / 0.25)" },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
