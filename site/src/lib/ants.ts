import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ANTS_DATA_PATH = resolve(__dirname, '../../public/gallery/data/ants-data.json');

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

export interface AntsData {
  schema_version: number;
  suite: string;
  calibration: {
    world_size: number;
    ant_count: number;
    hidden_random_mean?: number;
    hidden_reference_mean?: number;
  };
  models: AntModelRow[];
}

export function antSlug(id: string): string {
  return id.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-|-$/g, '');
}

export function antsData(): AntsData | null {
  if (!existsSync(ANTS_DATA_PATH)) return null;
  try {
    return JSON.parse(readFileSync(ANTS_DATA_PATH, 'utf8')) as AntsData;
  } catch {
    return null;
  }
}
