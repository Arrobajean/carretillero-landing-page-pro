import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        /** Solo títulos, horas y precios: la base plana se apoya en la balda. */
        load: ['"Alfa Slab One"', "Georgia", "serif"],
      },
      colors: {
        concrete: "#dee2e3",
        ink: "#14181b",
        /** Texto secundario sobre `concrete` o blanco. */
        soft: "#454c50",
        /** Azul de los montantes de estantería. */
        rack: { DEFAULT: "#1b4f9c", deep: "#133a75" },
        /** Naranja de los largueros y de la carretilla. */
        beam: { DEFAULT: "#f57c14", light: "#ffb16b" },
      },
    },
  },
  plugins: [],
} satisfies Config;
