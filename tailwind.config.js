/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0813",
        deep: "#120E1F",
        panel: "#1B1530",
        border: "#2C2444",
        accent: "#7C3AED",
        accent2: "#A855F7",
        glow: "rgba(124, 58, 237, 0.15)",
        accent3: "#DB2777",
        "accent3-hover": "#B0185F",
        silver: "#9891AC",
        white: "#F4F2FA",
        text: "#C7C2D9",
        success: "#22C55E",
        warning: "#F59E0B",
        error: "#EF4444",
        "error-soft": "#FCA5A5",
        info: "#38BDF8",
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
          "0%, 100%": { borderColor: "#2C2444" },
          "50%": { borderColor: "rgba(124,58,237,0.4)" },
        },
      },
    },
  },
  plugins: [],
};
