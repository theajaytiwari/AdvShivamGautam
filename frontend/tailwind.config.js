/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0c1a14',
          900: '#132c22',
          800: '#19392c',
          700: '#234f3e',
        },
        charcoal: {
          950: '#070808',
          900: '#0c0d0d',
          850: '#121413',
          800: '#181a19',
          700: '#242725',
        },
        accent: {
          gold: '#C5A880',
          cream: '#F4EFEA',
          dim: '#8E9893',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      }
    },
  },
  plugins: [],
}
