/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0a',
        void: '#000000',
        marble: '#FAF8F4',
        gold: {
          DEFAULT: '#C9A84C',
          light: '#dfc575',
          dark: '#a68532',
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      backgroundImage: {
        'radial-void': 'radial-gradient(circle at center, #111 0%, #000 100%)',
      }
    },
  },
  plugins: [],
}
