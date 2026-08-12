/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111F",
        deep: "#0B1828",
        panel: "#0F2036",
        border: "#1A3555",
        accent: "#0EA5E9",
        accent2: "#38BDF8",
        glow: "rgba(14, 165, 233, 0.12)",
        silver: "#94A3B8",
        white: "#F0F6FF",
        text: "#CBD5E1",
      },
      fontFamily: {
        barlow: ["Barlow", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        sweep: "sweep 6s ease-in-out infinite",
        blink: "blink 2.5s ease-in-out infinite",
        pulseNode: "pulse-node 4s ease-in-out infinite",
      },
      keyframes: {
        sweep: {
          "0%": { top: "100%", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.5" },
          "100%": { top: "-2px", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        "pulse-node": {
          "0%, 100%": { borderColor: "#1A3555" },
          "50%": { borderColor: "rgba(14,165,233,0.4)" },
        },
      },
    },
  },
  plugins: [],
};
