/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui"
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./page /**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
    safelist: [
    { pattern: /from-\[.*\]/ },
    { pattern: /to-\[.*\]/ },
    { pattern: /text-\[.*\]/ },
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
}

