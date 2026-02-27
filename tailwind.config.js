/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  safelist: [ // Safelist classes
    'text-primary-1000'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          100: 'rgba(168, 24, 0, 0.1)',
          200: 'rgba(168, 24, 0, 0.2)',
          300: 'rgba(168, 24, 0, 0.3)',
          400: 'rgba(168, 24, 0, 0.4)',
          500: 'rgba(168, 24, 0, 0.5)',
          600: 'rgba(168, 24, 0, 0.6)',
          700: 'rgba(168, 24, 0, 0.7)',
          800: 'rgba(168, 24, 0, 0.8)',
          900: 'rgba(168, 24, 0, 0.9)',
          1000: 'rgba(168, 24, 0, 1)',
        },
        secondary: '#6C757D',
        tertiary: '#212529',
        quarternary: '#FFF',
      }
    },
    container: {
      center: true,
    }
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        '.text-size-1': {
          '@apply text-2xl lg:text-3xl xl:text-4xl': {},
        },
        '.text-size-2': {
          '@apply text-xl lg:text-2xl xl:text-3xl': {},
        },
        '.text-size-3': {
          '@apply text-lg lg:text-xl xl:text-2xl': {},
        },
        '.text-size-4': {
          '@apply text-base lg:text-lg xl:text-xl': {},
        },
        '.text-size-5': {
          '@apply text-sm lg:text-base xl:text-lg': {},
        },
        '.text-size-6': {
          '@apply text-xs lg:text-sm xl:text-base': {},
        },
        '.text-size-7': {
          '@apply text-xs lg:text-sm': {},
        },
        '.text-size-8': {
          '@apply text-xs': {},
        }
      };
      addUtilities(newUtilities, ['responsive']);
    }
  ],
}

