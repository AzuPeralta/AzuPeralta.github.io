// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://azuperalta.github.io',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
