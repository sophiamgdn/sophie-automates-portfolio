import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { paper: '#F5F4F0', ink: '#0F1115', muted: '#4A4F5A', line: '#D8D6CF', accent: '#0A55D6', card: '#FFFFFF' },
      fontFamily: { serif: ['var(--font-serif)', 'Georgia', 'serif'], sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
      borderRadius: { card: '24px' },
    },
  },
  plugins: [],
} satisfies Config;
