import type { Config } from "tailwindcss";

// Paleta extraída de la web en producción (reformalo.netlify.app).
// Los derivados salen siempre de la misma familia de azul.
const config: Config = {
  // Los estados :hover solo se aplican en dispositivos con ratón (no al tocar).
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.ts",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#5170FF",
          dark: "#3A52CC",
          light: "#7A91FF",
          soft: "#C3CDFB",
          softer: "#DCE3FF",
          mist: "#EEF1FF",
        },
        // Fondo casi negro, texto hueso y grises cálidos.
        night: "#0B0B0C",
        panel: "#161618",
        paper: "#EDEBE6",
        ash: "#A3A199",
        soot: "#44423D",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out-strong": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
        blink: {
          "0%,80%,100%": { opacity: ".25" },
          "40%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        orbit: "spin 18s linear infinite",
        "orbit-slow": "spin 28s linear infinite reverse",
        blink: "blink 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
