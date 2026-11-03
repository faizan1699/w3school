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
        }
      },
    },
  },
  plugins: [],
};
export default config;
