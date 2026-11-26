/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aun: { navy: "#343074", green: "#00a858" },

        // Light theme: these remap the dark-theme classes used across the pages
        gray: {
          950: "#e8ecf4", 900: "#f6f8fc", 800: "#e1e6f1", 700: "#cbd2e3",
          600: "#6f7692", 500: "#5f6784", 400: "#4f5775", 300: "#383f5a",
        },
        indigo: {
          950: "#e9e8f6", 900: "#dddcf1", 800: "#c7c5e6", 700: "#5b56a3",
          600: "#343074", 500: "#44408c", 400: "#343074", 300: "#3d3984",
        },
        red:    { 900: "#fbd5d5", 400: "#dc2626", 300: "#b91c1c" },
        green:  { 900: "#d9f5e6", 300: "#166534" },
        blue:   { 900: "#dbe7fb", 300: "#1e40af" },
        yellow: { 900: "#fdf0c7", 400: "#b45309", 300: "#92400e" },
        purple: { 900: "#ebdffb", 300: "#6b21a8" },
        pink:   { 900: "#fbdcec", 300: "#9d174d" },
      },
    },
  },
  plugins: [],
};