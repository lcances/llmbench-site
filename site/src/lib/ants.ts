import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { GalleryModel } from './gallery';

const ANTS_DATA_PATH = resolve('public/gallery/data/ants-data.json');

export interface AntAttempt {
  attempt: number;
  selected_round: number | null;
  round1_practice_raw: number;
  best_practice_raw: number;
  hidden_raw: number | null;
  hidden_score: number | null;
  improved: boolean;
  ok: boolean;
}

export interface AntModelRow {
  id: string;
  model: string;
  label: string;
  runtime: string;
  quant: string;
  hw_profile: string;
  parts: {
    land: boolean;
    things: boolean;
    ant: boolean;
    brain: boolean;
  };
  brain: {
    attempts: number;
    valid_attempts: number;
    median_score: number | null;
    min_score: number | null;
    max_score: number | null;
    median_raw: number | null;
    improved_attempts: number;
    per_attempt: AntAttempt[];
  };
  assets: {
    viewer: string;
  };
}

export interface AntPrompt {
  id: string;
  title: string;
  prompt: string;
}

export interface AntsData {
  schema_version: number;
  suite: string;
  calibration: {
    world_size: number;
    ant_count: number;
    hidden_random_mean?: number;
    hidden_reference_mean?: number;
  };
  prompts?: AntPrompt[];
  models: AntModelRow[];
}

export function antSlug(id: string): string {
  return id.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-|-$/g, '');
}

export function antHref(row: Pick<AntModelRow, 'id'>): string {
  return `/gallery/ants/${antSlug(row.id)}/`;
}

export function antQuantName(quant: string): string {
  return quant.replace(/^gguf-/, '');
}

export function antRuntimeName(runtime: string): string {
  const [name, version] = runtime.split('@');
  if (!name) return '';
  return [name[0].toUpperCase() + name.slice(1), version?.replace(/^v/, '')].filter(Boolean).join(' ');
}

export function antPartsPassed(parts: AntModelRow['parts']): number {
  return Number(parts.land) + Number(parts.things) + Number(parts.ant) + Number(parts.brain);
}

/**
 * Color tier for calibrated Ant Colony brain scores (0 = random, 100 = reference).
 */
export function antScoreTier(score: number | null): 'high' | 'mid' | 'low' {
  if (score === null) return 'low';
  return score >= 50 ? 'high' : score >= 10 ? 'mid' : 'low';
}

export function sortAntModels(models: AntModelRow[]): AntModelRow[] {
  return [...models].sort((a, b) => {
    const sa = a.brain.median_score ?? -Infinity;
    const sb = b.brain.median_score ?? -Infinity;
    if (sb !== sa) return sb - sa;
    const ma = a.brain.max_score ?? -Infinity;
    const mb = b.brain.max_score ?? -Infinity;
    if (mb !== ma) return mb - ma;
    const pa = antPartsPassed(a.parts);
    const pb = antPartsPassed(b.parts);
    if (pb !== pa) return pb - pa;
    return a.label.localeCompare(b.label);
  });
}

function matchKey(name: string, quant: string): string {
  return `${name.trim().toLowerCase()}|${quant.trim().toLowerCase()}`;
}

/**
 * Match Ant Colony rows to Gallery voxel rows by (label/model, quant).
 * Returns a map keyed by GalleryModel.id.
 */
export function antsByGalleryModel(
  galleryModels: GalleryModel[],
  data: AntsData | null = antsData(),
): Map<string, AntModelRow> {
  const byGalleryId = new Map<string, AntModelRow>();
  if (!data || data.models.length === 0) return byGalleryId;

  const antByKey = new Map<string, AntModelRow>();
  for (const row of data.models) {
    antByKey.set(matchKey(row.label, row.quant), row);
    antByKey.set(matchKey(row.model, row.quant), row);
  }

  for (const gm of galleryModels) {
    const found = antByKey.get(matchKey(gm.label, gm.quant));
    if (found) byGalleryId.set(gm.id, found);
  }
  return byGalleryId;
}

/**
 * Find the matching GalleryModel for an AntModelRow, if one exists.
 */
export function galleryModelForAnt(
  row: AntModelRow,
  galleryModels: GalleryModel[],
): GalleryModel | undefined {
  const labelKey = matchKey(row.label, row.quant);
  const modelKey = matchKey(row.model, row.quant);
  return galleryModels.find((gm) => {
    const k = matchKey(gm.label, gm.quant);
    return k === labelKey || k === modelKey;
  });
}

let cache: AntsData | null | undefined;

export function antsData(): AntsData | null {
  if (cache !== undefined) return cache;
  if (!existsSync(ANTS_DATA_PATH)) {
    cache = null;
    return cache;
  }
  try {
    cache = JSON.parse(readFileSync(ANTS_DATA_PATH, 'utf8')) as AntsData;
    return cache;
  } catch {
    cache = null;
    return cache;
  }
}
