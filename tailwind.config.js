/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fdf6ef',
          100: '#faeadb',
          200: '#f4d2b5',
          300: '#ecb485',
          400: '#e38d53',
          500: '#dc6f2e',
          600: '#ce5823',
          700: '#ab421f',
          800: '#883520',
          900: '#6d2d1e',
          950: '#3b140d',
        },
        sand: {
          50:  '#faf8f3',
          100: '#f3ede2',
          200: '#e8dcc4',
          300: '#d9c49f',
          400: '#c8a877',
          500: '#bc9059',
          600: '#af7a4b',
          700: '#92623f',
          800: '#765038',
          900: '#604330',
          950: '#332218',
        },
        earth: {
          50:  '#f6f4f0',
          100: '#ebe7de',
          200: '#d6cebc',
          300: '#beaf94',
          400: '#a6916f',
          500: '#977d5a',
          600: '#89704f',
          700: '#725c43',
          800: '#5e4b3b',
          900: '#4e3e32',
          950: '#29201a',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      boxShadow: {
        'card': '0 2px 12px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.08)',
        'hero': '0 20px 60px rgba(0,0,0,0.3)',
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #fdf6ef 0%, #f3ede2 100%)',
        'hero-overlay': 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)',
      }
    },
  },
  plugins: [],
}
