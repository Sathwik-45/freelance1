/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#f7d794',
          DEFAULT: '#f39c12',
          dark: '#e67e22',
        },
        secondary: {
          light: '#34495e',
          DEFAULT: '#2c3e50',
          dark: '#1a252f',
        },
        accent: '#e74c3c',
        luxury: {
          gold: '#D4AF37',
          charcoal: '#121212',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000')",
      }
    },
  },
  plugins: [],
}
