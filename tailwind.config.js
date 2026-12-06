/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8F8F5',
        lime: '#B8F45A',
        pink: '#FF789E',
        purple: '#7950F2',
        ink: '#111111',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        brutal: '4px 4px 0 #111111',
        'brutal-md': '6px 6px 0 #111111',
        'brutal-lg': '8px 8px 0 #111111',
      },
    },
  },
  plugins: [],
};
