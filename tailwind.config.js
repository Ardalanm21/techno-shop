/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true, // همه کلاس‌ها !important می‌شن
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // fontFamily: {
      //   sans: ["Vazir", "sans-serif"], // متن اصلی
        
      // },
      colors: {
        primary: "#E8A20D",
        primary_bg: "#fffcf5",
        primary_hover: "#FDF6E6",
        link_hover: "#F9E6BB",
        secondary: "#3C3C3C",
        color_text: "#1f1f1f",
        button_hover: "#111827",
        shade: "#0B141B",
        shade_2: "#191C27",
        neutral: {
          gray: {
            1: "#F8F8F8",
            2: "#F0F0F0",
            3: "#EDEDED",
            4: "#D6D6D6",
            5: "#CBCBCB",
            6: "#AFAFAF",
            7: "#898989",
            8: "#656565",
            9: "#434343",
            10: "#242424",
          },
        },
        state: {
          error: "#C30000",
          "error-light": "#ED2E2E",
          "error-bg": "#FFF2F2",
          warning: "#A9791C",
          "warning-light": "#F4B740",
          "warning-bg": "#FFF8E1",
          success: "#00966D",
          "success-light": "#00BA88",
          "success-bg": "#F3FDFA",
          pending:"#0d6efd",
          "pending-bg":"#0d6efd1a"

        },
      },
    },
  },
  plugins: [],
};
