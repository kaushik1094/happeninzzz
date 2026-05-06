/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: "#0f3a2e",
          forest: "#1f5d4c",
          sage: "#5b8772",
        },
        blush: {
          50: "#fff5f5",
          100: "#ffe4e6",
          200: "#fbcfd1",
          300: "#f5b1b4",
          400: "#ed8a8e",
        },
        gold: {
          400: "#d4a857",
          500: "#b8862c",
          600: "#9a6e1f",
        },
        cream: "#fdf8f3",
      },
      fontFamily: {
        script: ['"Great Vibes"', '"Pinyon Script"', "cursive"],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "marble-blush":
          "radial-gradient(at 20% 10%, rgba(245,177,180,0.35) 0%, transparent 50%), radial-gradient(at 80% 90%, rgba(212,168,87,0.18) 0%, transparent 55%), linear-gradient(135deg, #fdf8f3 0%, #fff5f5 100%)",
        "gold-shine":
          "linear-gradient(135deg, #d4a857 0%, #f4d489 30%, #b8862c 55%, #f4d489 75%, #d4a857 100%)",
      },
      animation: {
        "float-slow": "float 7s ease-in-out infinite",
        "float-delay": "float 9s ease-in-out infinite 1.5s",
        shimmer: "shimmer 3s linear infinite",
        "fade-up": "fadeUp 1s ease-out forwards",
        spin_slow: "spin 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(2deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        "glow-gold": "0 0 40px rgba(212,168,87,0.35)",
        "glow-blush": "0 0 60px rgba(245,177,180,0.45)",
        elegant: "0 25px 60px -20px rgba(15,58,46,0.35)",
      },
    },
  },
  plugins: [],
};
