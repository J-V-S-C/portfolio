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
        alabaster: '#F6F1E6',
        paper: '#FDFAF3',
        plinth: '#E8CC80',
        hairline: '#CDC2AC',
        'hairline-active': '#84775E',
        charcoal: '#141311',
        muted: '#524C42',
        forest: '#141311',
        'forest-hover': '#36322B',
        ochre: '#9C7422',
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
