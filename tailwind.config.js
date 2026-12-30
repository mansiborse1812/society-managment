export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        society: {
          navy: '#101B33',
          blue: '#3157D5',
          cyan: '#23C9D6',
          success: '#16A36A',
          warning: '#F2A93B',
          danger: '#E34B55',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
