/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070C18',
          900: '#0B132B',
          800: '#15203D',
          700: '#1C2541',
          600: '#2A3B5C',
          500: '#3A506B',
          100: '#E6ECF5',
          50: '#F0F4F9',
        },
        academic: {
          slate: '#475569',
          border: '#E2E8F0',
          paper: '#FDFBF7',
          accent: '#0E7490',
          accentHover: '#0891B2',
          gold: '#B45309',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
