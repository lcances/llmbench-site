import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = resolve(__dirname, '..');
const DEFAULT_DB = process.env.LLMBENCH_INDEX_DB || '/home/lcances/llmbench/results/index.sqlite';
const GALLERY_DATA_PATH = resolve(SITE_DIR, 'public/gallery/data/gallery-data.json');
const DEST_PATH = resolve(SITE_DIR, 'data/performance.json');

const CONTEXT_BUCKETS = [
  { key: '512', tokens: 512, label: '512' },
  { key: '2k', tokens: 2048, label: '2k' },
  { key: '4k', tokens: 4096, label: '4k' },
  { key: '8k', tokens: 8192, label: '8k' },
  { key: '16k', tokens: 16384, label: '16k' },
  { key: '32k', tokens: 32768, label: '32k' },
  { key: '64k', tokens: 65536, label: '64k' },
  { key: '128k', tokens: 131072, label: '128k' },
  { key: '256k', tokens: 262144, label: '256k' },
];

const RUNTIME_KEYS = {
  'llama.cpp|baseline': 'llama.cpp',
  'llama.cpp|best:kv_type=q8_0': 'llama.cpp-q8',
  'ollama|defaults': 'ollama',
  'basalt|none': 'basalt',
};

function contextBucket(ctx, promptTokens) {
  if (promptTokens === 512) return '512';
  if (promptTokens === 2048 || (ctx === 2048 && promptTokens === 1728)) return '2k';
  if (ctx === 4096 && promptTokens === 3776) return '4k';
  if (promptTokens === 8192 || (ctx === 8192 && promptTokens === 7872)) return '8k';
  if (ctx === 16384 && promptTokens === 16064) return '16k';
  if (promptTokens === 32768 || (ctx === 32768 && promptTokens === 32448)) return '32k';
  if (ctx === 65536) return '64k';
  if (ctx === 128000 || ctx === 131072) return '128k';
  if (ctx === 262144) return '256k';
  return null;
}

function median(values) {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function main() {
  const dbPath = process.argv[2] ? resolve(process.cwd(), process.argv[2]) : DEFAULT_DB;
  if (!existsSync(dbPath)) {
    console.error(`Error: index.sqlite not found at ${dbPath}`);
    process.exit(1);
  }
  if (!existsSync(GALLERY_DATA_PATH)) {
    console.error(`Error: gallery-data.json not found at ${GALLERY_DATA_PATH}`);
    process.exit(1);
  }

  const gallery = JSON.parse(readFileSync(GALLERY_DATA_PATH, 'utf8'));
  const galleryKeys = new Set(gallery.models.map((m) => `${m.label}|${m.quant}`));

  const db = new DatabaseSync(dbPath, { readOnly: true, readBigInts: true });
  try {
    const metaRows = db.prepare('SELECT key, value FROM meta').all();
    const meta = Object.fromEntries(metaRows.map((r) => [String(r.key), String(r.value)]));

    const profileRows = db
      .prepare(
        `SELECT name, description, gpu_count, gpu_name_contains, gpu_vram_gb, ram_gb
         FROM profiles
         WHERE name IN ('budget', 'enthusiast')
         ORDER BY gpu_count ASC, name ASC`,
      )
      .all();

    const profiles = profileRows.map((r) => ({
      id: String(r.name),
      label: r.name === 'budget' ? 'Budget (1× GPU)' : 'Enthusiast (2× GPU)',
      description: r.description ? String(r.description) : String(r.name),
      gpu_count: r.gpu_count === null ? null : Number(r.gpu_count),
      gpu_vram_gb: r.gpu_vram_gb === null ? null : Number(r.gpu_vram_gb),
      ram_gb: r.ram_gb === null ? null : Number(r.ram_gb),
    }));

    // Fetch all completed single-stream full-benchmark results and their reps.
    const resultRows = db
      .prepare(
        `SELECT r.id, r.profile, r.model, r.artifact_format, r.artifact_quant,
                r.runtime_name, COALESCE(ro.role, 'none') AS role,
                r.ctx, r.prompt_tokens, r.config, r.timestamp,
                rep.decode_tps
         FROM results r
         LEFT JOIN roles ro ON ro.sweep_id = r.sweep_id AND ro.config_hash = r.base_config_hash
         JOIN reps rep ON rep.result_id = r.id
         WHERE r.family = 'full'
           AND r.outcome = 'completed'
           AND (r.concurrency IS NULL OR r.concurrency = 1)
           AND r.profile IN ('budget', 'enthusiast')
           AND rep.decode_tps IS NOT NULL`,
      )
      .all();

    // Group reps by result id first.
    const byResultId = new Map();
    for (const r of resultRows) {
      const runtimeKey = RUNTIME_KEYS[`${r.runtime_name}|${r.role}`];
      if (!runtimeKey) continue;
      const quant = `${r.artifact_format}-${r.artifact_quant}`;
      const modelKey = `${r.model}|${quant}`;
      if (!galleryKeys.has(modelKey)) continue;

      let cfg = null;
      if (r.config) {
        try {
          cfg = JSON.parse(String(r.config));
        } catch {
          cfg = null;
        }
      }

      // Basalt runs include speculative-decoding and KV-quantized variants under role='none';
      // keep only the non-speculative default-KV baseline (spec=0, or spec=1 for DSpark models
      // like inkling-2-mini where 1 token/step disables the drafter) for fair single-stream speeds.
      if (runtimeKey === 'basalt' && ((cfg?.spec !== 0 && cfg?.spec !== 1) || cfg?.kv !== undefined)) continue;

      const ctx =
        r.ctx !== null
          ? Number(r.ctx)
          : typeof cfg?.max_context === 'number'
            ? cfg.max_context
            : null;
      const promptTokens = r.prompt_tokens === null ? null : Number(r.prompt_tokens);
      const bucket = contextBucket(ctx, promptTokens);
      if (!bucket) continue;

      const id = String(r.id);
      let entry = byResultId.get(id);
      if (!entry) {
        entry = {
          profile: String(r.profile),
          model: String(r.model),
          quant,
          runtime: runtimeKey,
          bucket,
          timestamp: r.timestamp ? String(r.timestamp) : '',
          tps: [],
        };
        byResultId.set(id, entry);
      }
      entry.tps.push(Number(r.decode_tps));
    }

    // For each (modelKey, profile, runtime, bucket), pick the measurement with
    // the most reps (preferring 5-rep standard sweep over 1-rep probe), then newest timestamp.
    const bestCell = new Map();
    for (const entry of byResultId.values()) {
      const med = median(entry.tps);
      if (med === null) continue;
      const key = `${entry.model}|${entry.quant}\u0000${entry.profile}\u0000${entry.runtime}\u0000${entry.bucket}`;
      const prev = bestCell.get(key);
      if (
        !prev ||
        entry.tps.length > prev.reps ||
        (entry.tps.length === prev.reps && entry.timestamp > prev.timestamp)
      ) {
        bestCell.set(key, {
          profile: entry.profile,
          model: entry.model,
          quant: entry.quant,
          runtime: entry.runtime,
          bucket: entry.bucket,
          reps: entry.tps.length,
          timestamp: entry.timestamp,
          decode_tps: round2(med),
        });
      }
    }

    // Assemble compact nested structure keyed by gallery model id (or label|quant).
    const models = {};
    for (const cell of bestCell.values()) {
      const mk = `${cell.model}|${cell.quant}`;
      models[mk] ??= {};
      models[mk][cell.profile] ??= {};
      models[mk][cell.profile][cell.runtime] ??= {};
      models[mk][cell.profile][cell.runtime][cell.bucket] = cell.decode_tps;
    }

    // Sort keys deterministically for clean git diffs.
    const sortedModels = {};
    for (const mk of Object.keys(models).sort()) {
      sortedModels[mk] = {};
      for (const prof of Object.keys(models[mk]).sort()) {
        sortedModels[mk][prof] = {};
        for (const rt of Object.keys(models[mk][prof]).sort()) {
          sortedModels[mk][prof][rt] = {};
          for (const b of CONTEXT_BUCKETS) {
            if (models[mk][prof][rt][b.key] !== undefined) {
              sortedModels[mk][prof][rt][b.key] = models[mk][prof][rt][b.key];
            }
          }
        }
      }
    }

    const output = {
      schema_version: 1,
      bench_version: meta.bench_version ?? 'v1',
      built_at: meta.built_at ?? null,
      profiles,
      contexts: CONTEXT_BUCKETS,
      models: sortedModels,
    };

    mkdirSync(dirname(DEST_PATH), { recursive: true });
    writeFileSync(DEST_PATH, JSON.stringify(output, null, 2) + '\n', 'utf8');

    const modelCount = Object.keys(sortedModels).length;
    console.log(
      `Synced performance: ${modelCount}/${galleryKeys.size} gallery models, ${bestCell.size} context points -> ${DEST_PATH}`,
    );
  } finally {
    db.close();
  }
}

main();
