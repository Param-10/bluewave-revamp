/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '2.5rem',
        },
      },
      colors: {
        ink: '#101727',
        slate: '#1d2b45',
        mist: '#e8edf5',
        tide: '#0f5c8f',
        sea: '#1088b2',
        pearl: '#f6f8fb',
        sand: '#e7dfd4',
      },
      boxShadow: {
        soft: '0 16px 48px rgba(16, 23, 39, 0.08)',
        card: '0 12px 28px rgba(16, 23, 39, 0.12)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        rise: 'rise 700ms ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
