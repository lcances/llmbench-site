import { galleryData } from './gallery';
import { modelSlug, qualityData, type Group } from './quality';

let cache: Group[] | undefined;

/**
 * Every model with a page under /models/: the ones with published scores, plus
 * the ones only the gallery ran, which get a page with no scores.
 */
export function modelGroups(): Group[] {
  if (cache) return cache;
  const groups = [...qualityData().groups];
  const known = new Set(groups.map((g) => g.model.id));
  const slugs = new Set(groups.flatMap((g) => [g.slug, ...g.quants.map((q) => q.slug)]));
  for (const row of galleryData().models) {
    const repo = row.hf_repo;
    if (!repo || known.has(repo)) continue;
    known.add(repo);
    const slug = modelSlug(repo);
    if (slugs.has(slug)) throw new Error(`Two models share the URL slug "${slug}"`);
    slugs.add(slug);
    groups.push({
      slug,
      quants: [],
      model: {
        id: repo,
        slug,
        hfRepo: repo,
        name: repo.split('/').pop() ?? repo,
        baseModel: null,
        author: repo.includes('/') ? repo.split('/')[0] : null,
        pipelineTag: null,
        quantMethod: null,
        targetQuant: null,
        imatrix: null,
        params: null,
        tags: [],
        meta: {},
        scores: [],
        inDatabase: false,
      },
    });
  }
  cache = groups.sort((a, b) => a.model.name.localeCompare(b.model.name, 'en', { sensitivity: 'base' }));
  return cache;
}

/** The /models/ page of each base model id. */
export function modelPages(): Map<string, string> {
  return new Map(modelGroups().map((g) => [g.model.id, `/models/${g.slug}/`]));
}
