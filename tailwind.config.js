/**
 * Tailwind CSS v4 is configured CSS-first (see src/assets/styles/index.css, `@theme`).
 * This file is loaded from the stylesheet via `@config` and holds the brand palette
 * from the JABNET Nigeria Frontier logo kit so it lives in one obvious place.
 * @type {import('tailwindcss').Config}
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2957A4', // Power Blue
          'blue-dark': '#1B3F80',
          navy: '#0B1B3A',
          'navy-deep': '#081429',
          red: '#E93338', // Frontier Red
          'red-dark': '#C8262C',
          'red-soft': '#FF8A8E',
          ink: '#182536',
          muted: '#647386',
          pale: '#F3F7FB',
          line: '#E1E8EF',
          tint: '#EEF3FB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'Arial', 'sans-serif'],
      },
    },
  },
};
