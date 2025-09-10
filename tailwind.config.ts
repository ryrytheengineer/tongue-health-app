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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#00BFA6",
          50: "#E0F7F4",
          100: "#B3EFE6",
          200: "#80E6D6",
          300: "#4DDDC6",
          400: "#26D5B9",
          500: "#00BFA6",
          600: "#00A693",
          700: "#008A7A",
          800: "#006F62",
          900: "#004D44",
        },
        secondary: {
          DEFAULT: "#007AFF",
          50: "#E6F3FF",
          100: "#B3DAFF",
          200: "#80C1FF",
          300: "#4DA8FF",
          400: "#1A8FFF",
          500: "#007AFF",
          600: "#0066E6",
          700: "#0052CC",
          800: "#003EB3",
          900: "#002A99",
        },
        accent: {
          DEFAULT: "#FF6B81",
          50: "#FFE9ED",
          100: "#FFBFC9",
          200: "#FF95A5",
          300: "#FF6B81",
          400: "#FF415D",
          500: "#FF1739",
          600: "#E6002A",
          700: "#CC0024",
          800: "#B3001F",
          900: "#99001A",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "DM Sans", "SF Pro Display", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
