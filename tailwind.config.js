/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mimimo-cream': '#FDFBF7',
        'mimimo-black': '#2D2D2D',
        'mimimo-pink': '#FFB7B2',
        'mimimo-pink-hover': '#FF9E99',
        'mimimo-gray': '#E0E0E0',
        // Momo's colors (Siamese)
        'momo-blue': '#B5DEFF', 
        'momo-brown': '#4A3B32',
      },
      fontFamily: {
        'quicksand': ['Quicksand', 'sans-serif'],
        'xiaowei': ['ZCOOL XiaoWei', 'serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
