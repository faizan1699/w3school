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
        w3green: {
          DEFAULT: "#04AA6D",
          hover: "#059862",
          dark: "#037a4e",
          light: "#d9eee1",
        },
        w3dark: {
          DEFAULT: "#282A35",
          navbar: "#282A35",
          sidebar: "#1d2a35",
          editor: "#15202b",
        },
        w3gray: {
          bg: "#E7E9EB",
          light: "#F1F1F1",
          card: "#FFF4A3",
          pink: "#FFC0C7",
          cyan: "#D9EEE1",
        },
        clay: {
          50: "#f7f8fc",
          100: "#eef1f8",
          200: "#dde3f0",
          300: "#c8d2e6",
        },
      },
      borderRadius: {
        clay: "1.75rem",
        "clay-sm": "1.25rem",
        "clay-lg": "2.5rem",
      },
      boxShadow: {
        clay: "12px 12px 24px rgba(15, 23, 42, 0.08), -12px -12px 24px rgba(255, 255, 255, 0.9), inset 2px 2px 4px rgba(255, 255, 255, 0.6), inset -2px -2px 4px rgba(15, 23, 42, 0.04)",
        "clay-sm": "6px 6px 12px rgba(15, 23, 42, 0.06), -6px -6px 12px rgba(255, 255, 255, 0.8), inset 1px 1px 2px rgba(255, 255, 255, 0.5), inset -1px -1px 2px rgba(15, 23, 42, 0.03)",
        "clay-lg": "20px 20px 40px rgba(15, 23, 42, 0.10), -20px -20px 40px rgba(255, 255, 255, 0.95), inset 3px 3px 6px rgba(255, 255, 255, 0.6), inset -3px -3px 6px rgba(15, 23, 42, 0.05)",
        "clay-inset": "inset 4px 4px 8px rgba(15, 23, 42, 0.06), inset -4px -4px 8px rgba(255, 255, 255, 0.8)",
        "clay-press": "inset 6px 6px 12px rgba(15, 23, 42, 0.08), inset -6px -6px 12px rgba(255, 255, 255, 0.9)",
      },
      backgroundImage: {
        "clay-gradient": "linear-gradient(145deg, #f8fafc 0%, #eef2ff 50%, #f0f9ff 100%)",
        "clay-surface": "linear-gradient(145deg, #ffffff 0%, #f7f8fc 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
EOF