import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://huwenchao1991.github.io',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false }
});
