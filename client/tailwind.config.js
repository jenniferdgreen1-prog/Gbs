/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f8f6",
          100: "#dcefe8",
          200: "#b9dfd1",
          300: "#8ec9b4",
          400: "#5fac93",
          500: "#3f8f77",
          600: "#31735f",
          700: "#295c4d",
          800: "#234a3f",
          900: "#1e3e35",
        },
      },
    },
  },
  plugins: [],
};
