/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dental: {
          blue: '#0EA5E9',
          'dark-blue': '#3B82F6',
          'light-blue': '#7DD3FC',
          'sky': '#E0F2FE',
        },
      },
      backgroundImage: {
        'gradient-dental': 'linear-gradient(135deg, #0EA5E9 0%, #3B82F6 100%)',
        'gradient-dental-light': 'linear-gradient(135deg, #7DD3FC 0%, #0EA5E9 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
