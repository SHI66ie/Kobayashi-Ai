/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '475px', // Extra small screens
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      colors: {
        'toyota-red': '#EB0A1E',
        'racing-blue': '#0066CC',
        'track-gray': '#2A2A2A',
        // Paddock palette: warm neutrals driven by CSS variables (see globals.css)
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        panel2: 'rgb(var(--panel-2) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-muted': 'rgb(var(--ink-muted) / <alpha-value>)',
        'ink-faint': 'rgb(var(--ink-faint) / <alpha-value>)',
        signal: 'rgb(var(--signal) / <alpha-value>)',
        amber: 'rgb(var(--amber) / <alpha-value>)',
        moss: 'rgb(var(--moss) / <alpha-value>)',
      },
      fontFamily: {
        'racing': ['Orbitron', 'monospace'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': '0.625rem',
        '3xs': '0.5rem',
      },
      minWidth: {
        '44': '11rem',
        '48': '12rem',
        '52': '13rem',
      },
      minHeight: {
        '44': '11rem',
        '48': '12rem',
      },
    },
  },
  plugins: [],
}
