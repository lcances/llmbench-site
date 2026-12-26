// @ts-check
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The complete articles live in ../articles/<slug>/index.md, written by the
// writing app; this project only turns them into bench.auralis-lab.com.
const NOINDEX_PREFIXES = ['/benchmarks', '/performance'];

// Only /models/<slug>/ pages with original measured data here (Capability Gallery)
// are indexed; pure third-party publisher-score pages stay noindex.
function measuredModelPaths() {
  try {
    const raw = JSON.parse(readFileSync(resolve('public/gallery/data/gallery-data.json'), 'utf8'));
    const paths = new Set();
    for (const m of raw.models ?? []) {
      if (!m.hf_repo) continue;
      const slug = String(m.hf_repo)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      if (slug) paths.add(`/models/${slug}/`);
    }
    return paths;
  } catch {
    return new Set();
  }
}

const MEASURED_MODEL_PATHS = measuredModelPaths();

export default defineConfig({
  site: 'https://bench.auralis-lab.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        if (
          NOINDEX_PREFIXES.some(
            (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
          )
        ) {
          return false;
        }
        if (pathname === '/models/' || pathname.startsWith('/models/')) {
          return MEASURED_MODEL_PATHS.has(pathname);
        }
        return true;
      },
      serialize(item) {
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
