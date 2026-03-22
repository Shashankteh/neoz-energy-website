/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        prime: "#00BFFF",
        second: "#39FF14",
        accent: "#FF1493",
        dark: "#0a0a1a",
        body: "#1A1A3E",
        light: "#E8E8E8",
        chrome: "#C0C0C0"
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['"Exo 2"', 'sans-serif'],
        accent: ['Rajdhani', 'sans-serif'],
        display: ['"Bebas Neue"', 'cursive'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #8A2BE255 0deg, #00F0FF55 180deg, #8A2BE255 360deg)',
      }
    },
  },
  plugins: [],
}
