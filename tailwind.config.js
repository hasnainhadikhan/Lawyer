/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          deep:    '#0B1B33',
          darkest: '#06101F',
        },
        gold: {
          DEFAULT: '#C5A028',
          light:   '#F4E9C2',
          hover:   '#A9881C',
        },
        surface: '#F8F6F0',
        border:  '#E8E4DA',
        body:    '#3B4150',
        muted:   '#707682',
      },
      fontFamily: {
        playfair: ['"Google Sans Flex"', 'Roboto', 'system-ui', 'sans-serif'],
        inter:    ['Roboto', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
