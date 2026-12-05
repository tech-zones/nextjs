/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,mdx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#05060f', 900: '#080a16', 800: '#0d1020', 700: '#151a33' },
        brand: { violet: '#8b5cf6', pink: '#ec4899', cyan: '#22d3ee' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
        aurora: { '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' }, '50%': { transform: 'translate3d(4%,3%,0) scale(1.08)' } },
        caret: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up .6s ease both',
        aurora: 'aurora 18s ease-in-out infinite',
        caret: 'caret 1s steps(1) infinite',
      },
      screens: { '4k': '1980px' },
    },
  },
  plugins: [],
};
