/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF7F0',
        blush: '#E8A0AE',
        'blush-deep': '#D1798C',
        'blush-light': '#F6DDE2',
        gold: '#E3A857',
        'gold-deep': '#C98A3A',
        sage: '#9CB899',
        ink: '#4A3436',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['Quicksand', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
