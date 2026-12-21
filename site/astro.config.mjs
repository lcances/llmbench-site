// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The complete articles live in ../articles/<slug>/index.md, written by the
// writing app; this project only turns them into bench.auralis-lab.com.
const NOINDEX_PREFIXES = ['/benchmarks', '/models'];

export default defineConfig({
  site: 'https://bench.auralis-lab.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return !NOINDEX_PREFIXES.some(
          (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
        );
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
