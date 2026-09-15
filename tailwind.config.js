/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Poppins is the only family used across the UI. Every alias resolves
        // to it so `font-sans`, `font-serif` and `font-poppins` cannot drift.
        'poppins': ['"Poppins"', 'sans-serif'],
        'sans': ['"Poppins"', 'sans-serif'],
        'serif': ['"Poppins"', 'sans-serif'],
        'mono': ['"Poppins"', 'sans-serif'],
      },
  },
  },
  plugins: [],
}
