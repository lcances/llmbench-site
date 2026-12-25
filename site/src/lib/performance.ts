import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface PerformanceProfile {
  id: string;
  label: string;
  description: string;
  gpu_count: number | null;
  gpu_vram_gb: number | null;
  ram_gb: number | null;
}

export interface ContextBucket {
  key: string;
  tokens: number;
  label: string;
}

/**
 * Runtime -> ContextBucket key -> median output tokens/s (decode_tps).
 */
export type RuntimeSpeedMap = Record<string, Record<string, number>>;

/**
 * Profile ("budget" | "enthusiast") -> RuntimeSpeedMap.
 */
export type ProfileSpeedMap = Record<string, RuntimeSpeedMap>;

export interface PerformanceData {
  schema_version: number;
  bench_version: string;
  built_at: string | null;
  profiles: PerformanceProfile[];
  contexts: ContextBucket[];
  /** Keyed by `${model.label}|${model.quant}` matching gallery-data.json. */
  models: Record<string, ProfileSpeedMap>;
}

export const PERFORMANCE_SCHEMA_VERSION = 1;

const PERFORMANCE_DATA_PATH = resolve('data/performance.json');

let cache: PerformanceData | undefined;

function emptyPerformanceData(): PerformanceData {
  return {
    schema_version: PERFORMANCE_SCHEMA_VERSION,
    bench_version: 'v1',
    built_at: null,
    profiles: [],
    contexts: [],
    models: {},
  };
}

export function performanceData(): PerformanceData {
  if (cache) return cache;
  if (!existsSync(PERFORMANCE_DATA_PATH)) {
    cache = emptyPerformanceData();
    return cache;
  }
  const parsed = JSON.parse(readFileSync(PERFORMANCE_DATA_PATH, 'utf8')) as PerformanceData;
  if (parsed.schema_version !== PERFORMANCE_SCHEMA_VERSION) {
    throw new Error(
      `performance.json is schema ${parsed.schema_version}; this site reads schema ${PERFORMANCE_SCHEMA_VERSION}`,
    );
  }
  cache = parsed;
  return cache;
}
