/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: {
          DEFAULT: '#DB0F27',
          glow: '#FF2A44',
          deep: '#9E0819',
          muted: 'rgba(219, 15, 39, 0.14)',
        },
        charcoal: {
          DEFAULT: '#242124',
          deep: '#0C0A0C',
          obsidian: '#060506',
          surface: '#151215',
          slate: '#5D575D',
          sage: '#9E969E',
        },
        mist: {
          DEFAULT: '#F7F5F6',
          paper: '#EFECEEF2',
          card: '#FFFFFF',
        },
        cyan: {
          led: '#2FD6FF',
        },
        emerald: {
          led: '#3EE08A',
        }
      },
      fontFamily: {
        sans: ['"Geist"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Geist"', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        display: '-0.055em',
        heading: '-0.045em',
        sub: '-0.035em',
      },
      transitionTimingFunction: {
        'bonanza-standard': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
        'bonanza-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bonanza-spring': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      }
    },
  },
  plugins: [],
};
