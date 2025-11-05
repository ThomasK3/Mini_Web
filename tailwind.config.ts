import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gray: '#605e5e',
          white: '#ffffff',
          black: '#000000',
        },
      },
      fontFamily: {
        jockey: ['Jockey One', 'sans-serif'],
        sriracha: ['Sriracha', 'cursive'],
      },
    },
  },
  plugins: [],
};

export default config;
