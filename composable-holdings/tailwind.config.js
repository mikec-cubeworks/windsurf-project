/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core color palette
        carbon: '#0F1115',
        graphite: '#1C1F26',
        slate: '#2A2F3A',
        steel: '#3A3F4B',
        teal: '#3FA9A6',
        'primary-text': '#E6E8EC',
        'secondary-text': '#B5B8C2',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      fontWeight: {
        medium: '500',
        semibold: '600',
      },
      maxWidth: {
        '8xl': '1320px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
    },
  },
  plugins: [],
}
