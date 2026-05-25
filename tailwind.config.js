/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF5EB',
        'cream-light': '#FDFAF3',
        'cream-deep': '#F0E6D2',
        maroon: '#8B1F2E',
        'maroon-dark': '#6B1622',
        'maroon-light': '#A8364A',
        gold: '#C8922A',
        'gold-light': '#E8B84B',
        'gold-deep': '#A07520',
        charcoal: '#2C2520',
        'charcoal-soft': '#4A3F36',
        sage: '#7A8970',
        'sage-light': '#A5B89C',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-gold': 'pulseGold 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(200, 146, 42, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(200, 146, 42, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
