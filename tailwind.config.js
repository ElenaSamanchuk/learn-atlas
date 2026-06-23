/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#0a0f14',
        surface: '#111922',
        elevated: '#172230',
        ink: '#eef4fb',
        muted: '#8fa3b8',
        line: 'rgba(255 255 255 / 0.08)',
        accent: '#3dd6c6',
        'accent-soft': 'rgba(61 214 198 / 0.14)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(61 214 198 / 0.12)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
