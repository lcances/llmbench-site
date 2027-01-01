// @ts-check
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The complete articles live in ../articles/<slug>/index.md, written by the
// writing app; this project only turns them into bench.auralis-lab.com.
const NOINDEX_PREFIXES = ['/benchmarks', '/performance'];

// Only /models/<slug>/ pages with original measured data here (Capability Gallery)
// and /gallery/<model>/<task>/ pages that delivered a clean build are indexed;
// publisher-only model pages and crashed/blank gallery cells stay noindex.
function galleryIndexableSets() {
  const modelPaths = new Set();
  const cellPaths = new Set();
  try {
    const raw = JSON.parse(readFileSync(resolve('public/gallery/data/gallery-data.json'), 'utf8'));
    for (const m of raw.models ?? []) {
      if (!m.hf_repo) continue;
      const slug = String(m.hf_repo)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      if (slug) modelPaths.add(`/models/${slug}/`);
    }
    for (const c of raw.cells ?? []) {
      if (c.verdict !== 'delivered') continue;
      const slug = String(c.model).replace('@gguf-', '-').replace('@', '-').toLowerCase();
      cellPaths.add(`/gallery/${slug}/${c.task}/`);
    }
  } catch {
    // Fallback to empty sets if gallery data is absent.
  }
  return { modelPaths, cellPaths };
}

const { modelPaths: MEASURED_MODEL_PATHS, cellPaths: DELIVERED_GALLERY_CELL_PATHS } =
  galleryIndexableSets();
const GALLERY_CELL_RE = /^\/gallery\/(?!ants\/)[^/]+\/[^/]+\/$/;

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
        if (GALLERY_CELL_RE.test(pathname)) {
          return DELIVERED_GALLERY_CELL_PATHS.has(pathname);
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
