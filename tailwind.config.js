/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6e63ff',
          purpleDeep: '#4337ed',
          lime: '#e8ff78',
          limeNeon: '#b7ff00',
          red: '#e04e4e',
          pink: '#db5eb6',
          sky: '#70c8ff',
          orange: '#ff894a',
          yellow: '#ffd737',
          navy: '#001a4b',
          ink: '#17143a',
        },
      },
      fontFamily: {
        drukCond: ["'Druk Cond Trial'", "'Barlow Condensed'", "'Anton'", "sans-serif"],
        druk: ["'Druk Trial'", "'Barlow Condensed'", "'Oswald'", "sans-serif"],
        dharma: ["'Dharma Gothic M'", "'Barlow Condensed'", "sans-serif"],
        poppins: ["'Poppins'", "sans-serif"],
        coolvetica: ["'Coolvetica'", "'Space Grotesk'", "'Poppins'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
