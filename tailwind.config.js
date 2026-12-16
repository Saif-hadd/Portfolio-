/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#090D12',
          surface: '#111821',
          raised: '#161D27',
        },
        line: '#26303D',
        primary: '#E6EDF3',
        secondary: '#94A3B8',
        cloud: {
          DEFAULT: '#38BDF8',
          dim: '#1E6E9E',
        },
        op: {
          DEFAULT: '#34D399',
          dim: '#1A7A5C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
