/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C1A18",
        smoke: "#2C2926",
        parchment: "#F4EEE6",
        oat: "#E7D6C4",
        clay: "#B76E52",
        sage: "#7B8B6F",
        moss: "#4C5A45",
        gold: "#C5A15A",
        blush: "#D2A69B"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Manrope'", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(28, 26, 24, 0.12)",
        float: "0 30px 70px rgba(28, 26, 24, 0.18)"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 30%), radial-gradient(circle at 80% 0%, rgba(197,161,90,0.15), transparent 22%), radial-gradient(circle at 0% 80%, rgba(183,110,82,0.12), transparent 25%)"
      }
    }
  },
  plugins: []
};
