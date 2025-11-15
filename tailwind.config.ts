import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-red": "#e50914",
        "brand-dark": "#0b0f19",
        "brand-gray": "#181b23",
      },
      backgroundImage: {
        "fade-bottom":
          "linear-gradient(180deg, rgba(11,15,25,0) 0%, rgba(11,15,25,0.65) 65%, rgba(11,15,25,1) 100%)",
      },
      boxShadow: {
        "poster-glow": "0 10px 25px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
