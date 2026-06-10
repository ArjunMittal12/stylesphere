import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18181b",
        clay: "#b45f4d",
        moss: "#687a50",
        skyglass: "#dbeafe",
        linen: "#f8f4ee"
      },
      boxShadow: {
        soft: "0 18px 70px rgba(24, 24, 27, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
