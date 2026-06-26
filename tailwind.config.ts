import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // Paleta VANTHEL: negro, gris oscuro, verde bosque, rojo oscuro, blanco
        ink: {
          DEFAULT: "#070809",
          900: "#070809",
          800: "#0d1011",
          700: "#13181a",
          600: "#1b2225"
        },
        forest: {
          DEFAULT: "#1f3d2b",
          light: "#2f5a3f",
          deep: "#0f2419",
          glow: "#3fae6b"
        },
        blood: {
          DEFAULT: "#5c1212",
          light: "#8a1e1e",
          glow: "#c33636"
        },
        bone: {
          DEFAULT: "#e8e6df",
          dim: "#a7a59c"
        },
        ash: "#6b6f6c"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(63,174,107,0.35)",
        blood: "0 0 40px -8px rgba(195,54,54,0.35)"
      },
      keyframes: {
        fogdrift: {
          "0%": { transform: "translateX(-10%) translateY(0)", opacity: "0.4" },
          "50%": { opacity: "0.7" },
          "100%": { transform: "translateX(10%) translateY(-4%)", opacity: "0.4" }
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "45%": { opacity: "0.85" },
          "50%": { opacity: "0.4" },
          "55%": { opacity: "0.9" }
        },
        floatleaf: {
          "0%": { transform: "translateY(-5vh) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.8" },
          "100%": { transform: "translateY(105vh) translateX(8vw) rotate(360deg)", opacity: "0" }
        },
        risein: {
          "0%": { transform: "translateY(24px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }
        }
      },
      animation: {
        fog: "fogdrift 24s ease-in-out infinite alternate",
        flicker: "flicker 6s ease-in-out infinite",
        leaf: "floatleaf 14s linear infinite",
        risein: "risein 0.7s cubic-bezier(0.22,1,0.36,1) both"
      }
    }
  },
  plugins: []
};

export default config;
