import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pehchaan: {
          ink: "#12231f",
          leaf: "#0f766e",
          mint: "#e3f8ef",
          mango: "#f59e0b",
          ruby: "#be123c",
          sky: "#0ea5e9",
          stone: "#f6f2ea"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 118, 110, 0.18)"
      }
    }
  },
  plugins: []
} satisfies Config;
