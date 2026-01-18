/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dental: {
          green: '#10B981',
          'dark-green': '#059669',
          'light-green': '#34D399',
          'mint': '#F0FDF4',
          'emerald': '#047857',
          'pink': '#FFF5F5',
          'lavender': '#FAF5FF',
          'cream': '#FFFBEB',
          'pastel-pink': '#FEE2E2',
          'pastel-mint': '#DCFCE7',
          'pastel-lavender': '#F3E8FF',
        },
      },
      backgroundImage: {
        'gradient-dental': 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        'gradient-dental-light': 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
        'gradient-mint': 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)',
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
