/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Base surfaces
        ink: '#0a0812',        // near-black page background
        surface: '#120e1f',     // panel / card background
        surfaceAlt: '#1a1430',  // raised panel background
        line: '#2a2440',        // hairline borders on dark

        // Brand accent (Lahore dusk gradient: indigo -> violet -> amber)
        brand: {
          DEFAULT: '#6C4FF6',
          50: '#F1EEFE',
          100: '#E1DAFD',
          300: '#B6A3FB',
          500: '#6C4FF6',
          600: '#5936E8',
          700: '#4726BE',
        },
        gold: '#E8B65A', // Lahore dusk accent — sparingly, for price tags / signature marks

        // Text
        ivory: '#F5F3FA',
        muted: '#A79FC4',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'dusk-gradient':
          'radial-gradient(120% 120% at 50% 0%, #2a1e57 0%, #150f2b 45%, #0a0812 100%)',
        'card-sheen':
          'linear-gradient(155deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 40%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(108,79,246,0.25), 0 8px 40px -8px rgba(108,79,246,0.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
