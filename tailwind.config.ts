import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#09090f",
        panel: "#11111b",
        line: "#242435",
        accent: "#8b5cf6",
      },
      boxShadow: {
        glow: "0 0 50px rgba(139, 92, 246, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
