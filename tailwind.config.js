/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Noto Serif SC", "serif"],
        sans: ["Noto Sans SC", "sans-serif"],
      },
      colors: {
        cream: "#FDF8F3",
        cream-dark: "#F5EDE4",
        terracotta: "#C47B5B",
        terracotta-dark: "#A36347",
        sage: "#7D9D7C",
        sage-light: "#9BB89A",
        bark: "#2C2416",
        bark-muted: "#4A4035",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "float": "float 4s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-warm": "linear-gradient(135deg, #FDF8F3 0%, #F5EDE4 50%, #EDE4D9 100%)",
        "gradient-hero": "linear-gradient(160deg, #FDF8F3 0%, #F5EDE4 40%, rgba(125,157,124,0.12) 100%)",
      },
    },
  },
  plugins: [],
};
