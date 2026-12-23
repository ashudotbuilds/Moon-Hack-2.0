/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f2ede4",
        ink: "#101318",
        void: "#0b0e13",
        navy: "#08253a",
        teal: "#0a4f61",
        cyan: "#38d9f5",
        cyanDeep: "#0c7f99",
        orange: "#f07c2e",
        orangeInk: "#a94208",
        orangeSoft: "#f7e4d4",
        mutedLight: "#b8c2cc",
        mutedDark: "#49505a",
      },
      fontFamily: {
        display: ['"Archivo"', '"Bricolage Grotesque"', "sans-serif"],
        body: ['"Host Grotesk"', '"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.625rem",
        lg: "0.875rem",
        xl: "1.25rem",
        "2xl": "1.75rem",
        "3xl": "2.25rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
