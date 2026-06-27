import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0E0E10",
        paper: "#FFFFFF",
        panel: "#F7F7F4",
        line: "#C9C9C4",
        muted: "#6C6C6E",
        accent: "#3366FF"
      },
      fontFamily: {
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        pixel: [
          "\"Px437 IBM VGA 8x16\"",
          "\"IBM Plex Mono\"",
          "\"Courier New\"",
          "monospace"
        ]
      },
      boxShadow: {
        focus: "0 0 0 3px rgb(51 102 255 / 0.18)"
      }
    }
  },
  plugins: [forms]
};

export default config;
