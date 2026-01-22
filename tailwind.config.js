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
          bg: '#111827',
          DEFAULT: '#111827',
        },
        secondary: {
          bg: '#1f2937',
          DEFAULT: '#1f2937',
        },
        tertiary: {
          bg: '#0f172a',
          DEFAULT: '#0f172a',
        },
        text: {
          primary: '#ffffff',
          secondary: '#e5e7eb',
        },
        accent: {
          DEFAULT: '#10b981',
          hover: '#059669',
        },
        border: '#374151',
        muted: '#9ca3af',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
