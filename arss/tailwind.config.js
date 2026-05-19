/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#0A0A0A',
          white: '#FFFFFF',
          offwhite: '#F5F4F0',
          grey: '#E8E7E3',
          charcoal: '#1A1A1A',
          midgrey: '#8A8A8A',
          darkgrey: '#2C2C2C',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultrawide: '0.35em',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
