/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          maroon: "#4A0404",
          deep: "#2B0202",
          crimson: "#6E0B14",
          gold: "#D4AF37",
          goldLight: "#F5E29C",
          goldDark: "#9A7414",
          ivory: "#FFF8E7",
          cream: "#F9ECCF",
        },
      },
      fontFamily: {
        display: ['"Cinzel"', '"Cormorant Garamond"', "serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        script: ['"Great Vibes"', "cursive"],
        hindi: ['"Noto Serif Devanagari"', "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 10px 30px -10px rgba(212, 175, 55, 0.35)",
        "gold-glow": "0 0 24px rgba(212, 175, 55, 0.45)",
        royal: "0 20px 50px -12px rgba(0, 0, 0, 0.75)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        "float-slow": "floatSlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
