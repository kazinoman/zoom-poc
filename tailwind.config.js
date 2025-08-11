/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        "2xl": "1440px", // override the default 2xl breakpoint to 1440px
      },
      container: {
        center: true,
        padding: "1rem", // default padding for all sides
        screens: {
          sm: "100%",
          md: "100%",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1440px", // max container width
        },
      },
    },
  },
  plugins: [],
};
