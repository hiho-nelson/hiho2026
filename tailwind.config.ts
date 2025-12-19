import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        primary: "var(--color-primary)",
        "primary-dark": "var(--color-primary-dark)",
        accent: "var(--color-accent)",
        
        // Base colors
        dark: "var(--color-dark)",
        light: "var(--color-light)",
        "bg-light": "var(--color-bg-light)",
        gray: "var(--color-gray)",
        red: "var(--color-red)",
        
        // Legacy compatibility
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        primary: "var(--font-primary)",
        secondary: "var(--font-secondary)",
        sans: ["var(--font-primary)", "var(--font-secondary)"],
      },
      spacing: {
        "standard-gap": "var(--standard-gap)",
        "standard-padding": "var(--standard-padding)",
      },
      height: {
        "section": "var(--section-height)",
      },
    },
  },
  plugins: [],
} satisfies Config;
