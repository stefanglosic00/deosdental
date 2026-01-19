import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0D",
        ink2: "#111214",
        paper: "#F7F5F1",
        gold: "#C8A05B",
        gold2: "#E0C07A",
        ivory: "#FBF6EA",
      },
      borderRadius: {
        xl3: "1.75rem",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0,0,0,0.10)",
        softDark: "0 30px 80px rgba(0,0,0,0.45)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
      },
    },
  },
  plugins: [],
} satisfies Config;