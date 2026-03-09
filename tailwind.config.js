/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f8f9fb",
          100: "#f0f2f7",
          200: "#e1e5f0",
          300: "#c7cfe6",
          400: "#a8b3d8",
          500: "#8896c6",
          600: "#6b77b3",
          700: "#566199",
          800: "#46507f",
          900: "#3a416d",
        },
        accent: {
          50: "#fef3f2",
          100: "#fde8e5",
          200: "#fbd5ce",
          300: "#f7b8aa",
          400: "#f29278",
          500: "#eb7d5b",
          600: "#d6603d",
          700: "#b44c2f",
          800: "#94412a",
          900: "#7a3a25",
        },
      },
      fontFamily: {
        sans: ["Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-soft": "pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
