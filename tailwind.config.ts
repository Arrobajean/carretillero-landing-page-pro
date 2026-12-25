import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "sans-serif"],
        numbers: ['"Bricolage Grotesque"', "sans-serif"],
      },
      colors: {
        light: "#e4e4e4",
        dark: "#2b2b2b",
        ink: "#1b1b1b",
        /** Texto secundario sobre blanco o `light`. */
        soft: "#4d4d4d",
        line: "#bdbdbd",
      },
    },
  },
  plugins: [],
} satisfies Config;
