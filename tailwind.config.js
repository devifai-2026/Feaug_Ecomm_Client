/** @type {import('tailwindcss').Config} */
export default {
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Two families now. Poppins remains the default for body copy —
        // `font-sans` and the bare `html` rule still resolve to it, so
        // untouched components keep rendering exactly as before.
        'poppins': ['"Poppins"', 'sans-serif'],
        'sans': ['"Poppins"', 'sans-serif'],
        'mono': ['"Poppins"', 'sans-serif'],

        // Passenger Display is the brand/display face: the FEAUAG wordmark,
        // headings, and anything that should read as a title. `font-serif`
        // points here too, since the old alias-everything-to-Poppins setup
        // left it unused.
        'passenger': ['"Passenger Display"', '"Poppins"', 'sans-serif'],
        'display': ['"Passenger Display"', '"Poppins"', 'sans-serif'],
        'serif': ['"Passenger Display"', '"Poppins"', 'sans-serif'],
      },
  },
  },
  plugins: [],
}
