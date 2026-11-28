import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#073dff",
          primaryDark: "#152E50",
          primaryLight: "#244ED8",
          accent: "#2454B8",
          background: "#F6F8FB",
          surface: "#FFFFFF",
          section: "#EEF2F6",
          border: "#DBE3EB",
          text: "#17283D",
          muted: "#52637A",
          forest: "#205D4B",
          forestLight: "#EDF5F0",
          amber: "#8B5715",
          amberLight: "#FFF3DC",
        },
      },
      fontFamily: {
        display: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          '"Book Antiqua"',
          "Georgia",
          "serif",
        ],
        sans: [
          '"Inter"',
          '"Segoe UI"',
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        sm: "0 2px 10px rgba(15, 23, 42, 0.05)",
        card: "0 8px 24px rgba(15, 23, 42, 0.06)",
        lift: "0 12px 28px rgba(15, 23, 42, 0.1)",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1rem",
      },
      spacing: {
        18: "4.5rem",
      },
      maxWidth: {
        shell: "80rem",
      },
    },
  },
  plugins: [forms],
};

export default config;
