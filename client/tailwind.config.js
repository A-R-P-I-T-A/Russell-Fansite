/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#050811',
          card: 'rgba(13, 20, 38, 0.65)',
          petronas: '#00A19B',
          royal: '#1E40AF',
          navy: '#0F172A',
          silver: '#C0C0C0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'petronas-glow': '0 0 20px rgba(0, 161, 155, 0.3)',
        'petronas-glow-intense': '0 0 35px rgba(0, 161, 155, 0.6)',
      }
    },
  },
  plugins: [],
}
