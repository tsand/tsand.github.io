import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://tsand.github.io',
  integrations: [icon()],
  redirects: {
    '/links/github': 'https://go.theisensanders.com/github?from=short',
    '/links/linkedin': 'https://go.theisensanders.com/linkedin?from=short',
    '/links/calendar': 'https://go.theisensanders.com/calendar?from=short',
    '/links/cv': 'https://go.theisensanders.com/cv?from=short',
  },
});
