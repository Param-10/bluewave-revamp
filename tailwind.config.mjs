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
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1180px',
          '2xl': '1180px',
        },
      },
      maxWidth: {
        site: '1220px',
      },
      colors: {
        ivory: '#fbfaf6',
        pearl: '#f5f1e9',
        porcelain: '#fffdfa',
        linen: '#e9e1d6',
        mist: '#d9e6e9',
        ink: '#171715',
        charcoal: '#252522',
        graphite: '#3e3d38',
        stone: '#68645d',
        smoke: '#68645d',
        hairline: '#ddd6ca',
        wave: '#4b8797',
        'wave-deep': '#356d7c',
        'wave-soft': '#b8d8df',
        tide: '#477d73',
        indigo: '#5b678f',
      },
      boxShadow: {
        glass: '0 24px 80px rgba(38, 45, 44, 0.11), inset 0 1px 0 rgba(255,255,255,0.76)',
        'glass-soft': '0 12px 42px rgba(38, 45, 44, 0.08), inset 0 1px 0 rgba(255,255,255,0.68)',
        nav: '0 18px 60px rgba(38, 45, 44, 0.13), inset 0 1px 0 rgba(255,255,255,0.86)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        rise: 'rise 700ms cubic-bezier(0.21, 0.98, 0.35, 1) both',
        float: 'float 8s ease-in-out infinite',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        system: ['"Geist Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
