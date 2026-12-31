/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        birthstone: ['"Birthstone"', "cursive"],
        dynalight: ['"Dynalight"', "cursive"],
        plexSerif: ['"IBM Plex Serif"', "serif"],
        lora: ['"Lora"', "serif"],
        nanumPen: ['"Nanum Pen Script"', "cursive"],
        body: ["system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      colors: {
        brand: "#777777", // Grey for accents
        point: "#f4a4a4", // Soft pink/coral color from the image
        brandLight: "#f8f8f8", // Light grey for sections
        brandDark: "#333333", // Dark grey for background
      },
      keyframes: {
        slideUpFade: {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-10px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0", transform: "translateY(0) scale(0.5)" },
          "50%": { opacity: "1", transform: "translateY(-10px) scale(1)" },
        },
        barMove: {
          "0%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(2)" },
          "100%": { transform: "scaleY(1)" },
        },
        toastSlide: {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, 30px)",
          },
          "10%": {
            opacity: "1",
            transform: "translate(-50%, 0)",
          },
          "90%": {
            opacity: "1",
            transform: "translate(-50%, 0)",
          },
          "100%": {
            opacity: "0",
            transform: "translate(-50%, 30px)",
          },
        },
      },
      animation: {
        slideUpFade: "slideUpFade 1.5s ease-out forwards",
        twinkle: "twinkle 1.5s ease-in-out infinite",
        barMove: "barMove 2s ease-in-out infinite alternate",
        toastSlide: "toastSlide 2s ease-in-out forwards",
      },
    },
  },
};
