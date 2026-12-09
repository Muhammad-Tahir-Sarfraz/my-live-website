/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#000000',
        paper: '#ffffff',
        mist: '#f3f3f3',
      },
      maxWidth: {
        site: '1200px',
      },
    },
  },
  plugins: [],
}
