import tailwindcssAnimate from 'tailwindcss-animate';
import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        alabaster: '#F7F5F0',
        paper: '#FFFFFF',
        plinth: '#EFECE4',
        hairline: '#DDD8CE',
        'hairline-active': '#B8B1A3',
        charcoal: '#161614',
        muted: '#59564E',
        forest: '#163A2E',
        'forest-hover': '#0F2A21',
      },
      borderRadius: {
        sharp: '2px',
      },
      maxWidth: {
        editorial: '1140px',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
