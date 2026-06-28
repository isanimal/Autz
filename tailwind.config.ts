import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ember: "#b66b3f",
        leaf: "#6c7b4d",
        brass: "#d6a958",
        mahogany: "#2b100b",
        smoke: "#f2e8df",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        glow: "0 30px 90px rgba(178, 101, 62, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
