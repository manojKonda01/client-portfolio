import { defineConfig } from 'shadcn';

export default defineConfig({
  theme: {
    extend: {
      colors: {
        gold: '#f5c76a',
        bg: '#050816',
      },
    },
  },
  components: {
    button: {
      variants: {
        primary: {
          backgroundColor: 'var(--gold)',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: '#e0b95c',
          },
        },
        secondary: {
          backgroundColor: 'transparent',
          color: 'var(--gold)',
          border: '1px solid var(--gold)',
          '&:hover': {
            backgroundColor: 'rgba(245,199,106,0.1)',
          },
        },
      },
    },
  },
});