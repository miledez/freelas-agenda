import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Subtle brand accent derived from the Freelas App logo (its blue).
        // Used only for CTAs, active states, the FAB, and the "today" marker —
        // backgrounds and body text stay on the gray scale.
        brand: {
          50: "#eef6fc",
          100: "#d6e9f8",
          200: "#aed3f1",
          300: "#7bb7e8",
          400: "#4a9ade",
          500: "#2b86d1",
          600: "#1f74c4",
          700: "#185c9e",
          800: "#164e84",
        },
      },
    },
  },
  plugins: [],
};

export default config;
