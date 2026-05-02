module.exports = {
  theme: {
    extend: {
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(6deg)' },
        },
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(28px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        float2: 'float 7s ease-in-out 1s infinite',
        'fade-up': 'fadeUp 0.7s ease forwards',
      },
      backgroundImage: {
        'hero-gradient': "radial-gradient(ellipse 80% 60% at 50% 0%, #ffd6ec 0%, #e8f0ff 60%, #ffffff 100%)",
      }
    },
  },
}