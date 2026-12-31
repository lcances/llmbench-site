import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { formatCents, formatDuration, formatWattHours } from './gallery-format';

export { formatCents, formatDuration, formatWattHours };

export interface GalleryTask {
  id: string;
  title: string;
  kind: 'voxel' | 'html' | 'svg' | string;
  /** The exact text the model received for this scene. */
  prompt?: string;
}

export interface GallerySuite {
  id: string;
  tasks: GalleryTask[];
}

export interface GalleryModel {
  id: string;
  label: string;
  order: number;
  provider: string;
  runtime: string;
  quant: string;
  hw_profile: string;
  /** Base Hugging Face repo: the id the published scores use for the same model. */
  hf_repo?: string | null;
  /** The machine the row ran on, e.g. "LLM enthusiast build — 2× RTX 5060 Ti (32 GB VRAM), 64 GB RAM". */
  hardware?: string | null;
}

export interface VoxelMaterials {
  matte?: number;
  metal?: number;
  glass?: number;
  emissive?: number;
}

export interface VoxelStats {
  voxels: number;
  unique_colors: number;
  span?: [number, number, number] | number[];
  materials?: VoxelMaterials;
  clipped_voxels?: number;
  build_error?: string | null;
}

export interface TaskCheckEvidence {
  kind?: string;
  found?: number | boolean;
  expected?: number;
  diff_share?: number;
  failures?: string[];
  build_error?: string | null;
}

export interface CellEvidence {
  console_errors?: number;
  /** First line of each console message; no stack traces. */
  console_first?: string[];
  blocked_requests?: number;
  resource_errors?: number;
  overflow_x_px?: number;
  evaluation_timeout?: boolean;
  think?: {
    unclosed_think?: boolean;
  };
  voxel_stats?: VoxelStats;
  task_check?: TaskCheckEvidence;
  [key: string]: unknown;
}

export interface CellEnergy {
  j: number;
  basis: string;
  kwh: number;
}

export interface CellCost {
  tokens_in: number | null;
  tokens_out: number | null;
  duration_s: number | null;
  energy: CellEnergy | null;
  usd: number | null;
}

/** How a build was run: what differs from one model to the next. */
export interface CellRun {
  /** Context window given to the model, in tokens. */
  num_ctx: number | null;
  wall_timeout_s: number | null;
  /** Characters the model wrote as thinking and as its answer. */
  output: { thinking_chars: number; answer_chars: number } | null;
}

export interface AngleAsset {
  label: string;
  src: string;
}

export interface CellAssets {
  thumb: string | null;
  full: string | null;
  artifact: string | null;
  raw: string | null;
  angles?: AngleAsset[];
}

export interface JudgeRequirement {
  id: string;
  title: string;
  score: number;
  max_score: number;
  reason: string;
}

export interface CellJudge {
  judge_version: number;
  model: string;
  effort?: string | null;
  score: number;
  points: number;
  max_points: number;
  summary: string;
  requirements: JudgeRequirement[];
}

export interface GalleryCell {
  model: string;
  task: string;
  attempt?: number;
  verdict: string;
  reason: string;
  evidence: CellEvidence;
  judge?: CellJudge | null;
  cost: CellCost;
  assets: CellAssets;
  run?: CellRun;
  finish_reason?: string | null;
  natural_stop?: boolean | null;
}

export interface GalleryData {
  schema_version: number;
  suite: GallerySuite;
  defaults: {
    electricity_eur_per_kwh: number;
  };
  provenance: {
    results_commit: string | null;
    checker_version: number;
    judge_version?: number;
  };
  models: GalleryModel[];
  cells: GalleryCell[];
}

export function judgeScoreTier(score: number): 'high' | 'mid' | 'low' {
  return score >= 75 ? 'high' : score >= 40 ? 'mid' : 'low';
}

export function rowVisualScore(
  cells: Map<string, GalleryCell>,
  tasks: GalleryTask[],
): { overall: number; avgJudged: number | null; judged: number } {
  let sum = 0;
  let judged = 0;
  for (const t of tasks) {
    const j = cells.get(t.id)?.judge;
    if (j && typeof j.score === 'number') {
      sum += j.score;
      judged += 1;
    }
  }
  return {
    overall: tasks.length > 0 ? sum / tasks.length : 0,
    avgJudged: judged > 0 ? sum / judged : null,
    judged,
  };
}

export interface EvidenceChip {
  label: string;
  tone?: 'neutral' | 'warn' | 'bad' | 'ok';
}

export const DEFAULT_SUITE_TASKS: GalleryTask[] = [
  { id: 'alpine-chalet', title: 'Alpine Snow Chalet', kind: 'voxel' },
  { id: 'lighthouse-cliff', title: 'Lighthouse on a Cliff', kind: 'voxel' },
  { id: 'steam-locomotive', title: 'Vintage Steam Locomotive', kind: 'voxel' },
  { id: 'windmill-island', title: 'Floating Island Windmill', kind: 'voxel' },
  { id: 'dragon-perched', title: 'Dragon on a Castle Ruin', kind: 'voxel' },
];

/**
 * What a reader sees for a build. The mechanical verdict comes from the
 * benchmark's ladder; an outcome names it in plain words, and splits
 * "renders_broken" by cause, since a crash in the model's code and a build
 * stopped at the voxel limit are different stories.
 */
export interface Outcome {
  key: string;
  label: string;
  meaning: string;
}

export const OUTCOMES: Outcome[] = [
  {
    key: 'clean',
    label: 'Ran clean',
    meaning:
      "The code ran without an error and the build passes the scene's minimum check: enough voxels, colours, height and footprint to be a scene at all. It does not say the scene looks right. The picture does.",
  },
  {
    key: 'below',
    label: 'Below the minimum',
    meaning:
      "The code ran without an error, but the build misses the scene's minimum check: too few voxels or colours, or too small.",
  },
  {
    key: 'crashed',
    label: 'Crashed',
    meaning:
      'The code stopped on an error: a syntax error, or a variable or function that does not exist. The voxels placed before the error are still drawn, so a crashed build can show a partial scene.',
  },
  {
    key: 'limit',
    label: 'Over the voxel limit',
    meaning:
      'The code tried to place more than 150,000 voxels, the limit stated in the prompt, and was stopped there. The picture shows what was placed up to the limit.',
  },
  {
    key: 'hung',
    label: 'Hung',
    meaning: 'The code did not finish in the time the checker allows, so nothing was drawn.',
  },
  { key: 'blank', label: 'Blank', meaning: 'The code ran but placed nothing visible.' },
  {
    key: 'cut',
    label: 'Cut off',
    meaning: 'The answer stopped before its code block was closed, so there was no complete code to run.',
  },
  { key: 'nocode', label: 'No usable code', meaning: 'The answer held no code the checker could run.' },
  { key: 'none', label: 'No output', meaning: 'The model produced no answer, or could not be loaded.' },
];

const OUTCOME_BY_KEY = new Map(OUTCOMES.map((o) => [o.key, o]));
const OUTCOME_OF_VERDICT: Record<string, string> = {
  delivered: 'clean',
  fails_task_check: 'below',
  renders_broken: 'crashed',
  renders_blank: 'blank',
  truncated: 'cut',
  unparseable: 'nocode',
  no_output: 'none',
};

/** The error the build's code stopped on, if any. */
function buildError(cell: GalleryCell): string | null {
  return cell.evidence?.voxel_stats?.build_error ?? cell.evidence?.task_check?.build_error ?? null;
}

export function outcome(cell: GalleryCell): Outcome {
  let key = OUTCOME_OF_VERDICT[cell.verdict] ?? 'crashed';
  if (cell.verdict === 'renders_broken') {
    if (cell.evidence?.evaluation_timeout) key = 'hung';
    else if (/^Voxel limit exceeded/.test(buildError(cell) ?? '')) key = 'limit';
  }
  return OUTCOME_BY_KEY.get(key)!;
}

/** One line under the label: why, in the build's own terms. "" when the label says it all. */
export function outcomeDetail(cell: GalleryCell): string {
  const o = outcome(cell).key;
  const voxels = cell.evidence?.voxel_stats?.voxels ?? 0;
  if (o === 'crashed') {
    const error = buildError(cell) ?? cell.reason;
    return voxels > 0 ? `${error} (after ${formatNumber(voxels)} voxels)` : error;
  }
  if (o === 'below') return (cell.evidence?.task_check?.failures ?? []).join(', ') || cell.reason;
  if (o === 'clean') return `${formatNumber(voxels)} voxels`;
  if (o === 'limit') return 'stopped at 150,000 voxels';
  if (o === 'hung') return '';
  return cell.reason;
}

/** Outcomes that occur in the data, in the order of OUTCOMES. */
export function outcomesPresent(data: GalleryData): Outcome[] {
  const present = new Set(data.cells.map((c) => outcome(c).key));
  return OUTCOMES.filter((o) => present.has(o.key));
}

/** The export format these types mirror: SCHEMA_VERSION in the benchmark repo's gallery/data.py. */
export const GALLERY_SCHEMA_VERSION = 1;

const GALLERY_DATA_PATH = resolve('public/gallery/data/gallery-data.json');
const GALLERY_PUBLIC_ROOT = resolve('public/gallery');

let cache: GalleryData | undefined;

function emptyGalleryData(): GalleryData {
  return {
    schema_version: GALLERY_SCHEMA_VERSION,
    suite: {
      id: 'v1',
      tasks: DEFAULT_SUITE_TASKS,
    },
    defaults: {
      electricity_eur_per_kwh: 0.25,
    },
    provenance: {
      results_commit: null,
      checker_version: 2,
    },
    models: [],
    cells: [],
  };
}

export function galleryData(): GalleryData {
  if (cache) return cache;
  if (!existsSync(GALLERY_DATA_PATH)) {
    cache = emptyGalleryData();
    return cache;
  }
  const parsed = JSON.parse(readFileSync(GALLERY_DATA_PATH, 'utf8')) as GalleryData;
  if (parsed.schema_version !== GALLERY_SCHEMA_VERSION) {
    throw new Error(
      `gallery-data.json is schema ${parsed.schema_version}; this site reads schema ${GALLERY_SCHEMA_VERSION}`,
    );
  }
  const slugs = new Set<string>();
  for (const model of parsed.models) {
    const slug = rowSlug(model.id);
    if (slugs.has(slug)) throw new Error(`Two gallery rows share the URL slug "${slug}"`);
    slugs.add(slug);
  }
  const seen = new Set<string>();
  for (const cell of parsed.cells) {
    const key = `${cell.model}\u0000${cell.task}`;
    if (seen.has(key)) {
      throw new Error(`Duplicate gallery cell for (${cell.model}, ${cell.task})`);
    }
    seen.add(key);
  }
  cache = parsed;
  return cache;
}

function cleanGalleryRel(rel: string): string {
  const trimmed = rel.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    throw new Error(`Disallowed URI scheme in gallery asset path: "${rel}"`);
  }
  const normalized = trimmed.replace(/^(\.\/|\/)+/, '');
  const segments = normalized.split('/');
  if (segments.some((seg) => seg === '..' || seg === '.')) {
    throw new Error(`Disallowed path traversal segment in gallery asset path: "${rel}"`);
  }
  return normalized;
}

export function galleryAssetUrl(rel: string | null | undefined): string | null {
  if (!rel) return null;
  const cleaned = cleanGalleryRel(rel);
  if (!cleaned) return null;
  return `/gallery/${cleaned}`;
}

export function hasGalleryFile(rel: string): boolean {
  const cleaned = cleanGalleryRel(rel);
  if (!cleaned) return false;
  return existsSync(resolve(GALLERY_PUBLIC_ROOT, cleaned));
}

export function cellByKey(
  data: GalleryData,
  modelId: string,
  taskId: string,
): GalleryCell | undefined {
  return data.cells.find((c) => c.model === modelId && c.task === taskId);
}

export function cellsForModel(data: GalleryData, modelId: string): Map<string, GalleryCell> {
  const map = new Map<string, GalleryCell>();
  for (const c of data.cells) {
    if (c.model === modelId) map.set(c.task, c);
  }
  return map;
}

/** A model at one quant, with its build of each scene in suite order. */
export interface GalleryRow {
  model: GalleryModel;
  builds: { task: GalleryTask; cell: GalleryCell }[];
  delivered: number;
}

/** Gallery rows by base Hugging Face repo, in ladder order. */
export function galleryRowsByRepo(data: GalleryData = galleryData()): Map<string, GalleryRow[]> {
  const byRepo = new Map<string, GalleryRow[]>();
  for (const model of data.models) {
    if (!model.hf_repo) continue;
    const cells = cellsForModel(data, model.id);
    const builds = data.suite.tasks.flatMap((task) => {
      const cell = cells.get(task.id);
      return cell ? [{ task, cell }] : [];
    });
    if (builds.length === 0) continue;
    const delivered = builds.filter((b) => b.cell.verdict === 'delivered').length;
    byRepo.set(model.hf_repo, [...(byRepo.get(model.hf_repo) ?? []), { model, builds, delivered }]);
  }
  return byRepo;
}

/** "Q4_K_M" — a gallery quant without its format prefix. */
export function quantName(model: GalleryModel): string {
  return model.quant.replace(/^gguf-/, '');
}

/** URL segment of a row: "qwen3.5-35b-a3b@gguf-Q8_0" → "qwen3.5-35b-a3b-q8_0". */
export function rowSlug(id: string): string {
  return id.replace('@gguf-', '-').replace('@', '-').toLowerCase();
}

export function cellHref(cell: GalleryCell): string {
  return `/gallery/${rowSlug(cell.model)}/${cell.task}/`;
}

/** A row's name: the model, with its quant when the model ran at several. */
export function rowTitle(model: GalleryModel): string {
  return model.id.includes('@') ? `${model.label} · ${quantName(model)}` : model.label;
}

/**
 * A model's family and its size in billions of parameters, read from its name:
 * "Qwen" and 35 for "Qwen3.5-35B-A3B", "gemma-4" and 2 for "gemma-4-E2B-it",
 * "LFM" and 0.23 for "LFM2.5-230M", "Nemotron" for all Nemotron variants,
 * "Muse-Glimmer" for Muse-Glimmer variants, and "Other" for Sage/Vulcan.
 */
export function familyAndSize(model: GalleryModel): { family: string; size: number | null } {
  const name = model.hf_repo?.split('/').pop() ?? model.label;
  const parts = name.split('-');
  const at = parts.findIndex((p) => /^e?\d+(\.\d+)?[bm]$/i.test(p));
  const rawFamily = at <= 0 ? name : parts.slice(0, at).join('-');
  const family = /nemotron/i.test(rawFamily)
    ? 'Nemotron'
    : /^qwen/i.test(rawFamily)
      ? 'Qwen'
      : /^lfm/i.test(rawFamily)
        ? 'LFM'
        : /^muse-glimmer/i.test(rawFamily)
          ? 'Muse-Glimmer'
          : /^(?:sage|vulcan)/i.test(rawFamily)
            ? 'Other'
            : rawFamily;
  if (at <= 0) return { family, size: null };
  const token = parts[at].replace(/^e/i, '');
  const value = Number.parseFloat(token);
  const size = /m$/i.test(token) ? value / 1000 : value;
  return { family, size };
}

/** Size groups of the gallery's filter, smallest first. */
export const SIZE_GROUPS = [
  { key: 'small', label: 'Under 8B' },
  { key: 'medium', label: '8B to 20B' },
  { key: 'large', label: 'Over 20B' },
] as const;

export function sizeGroup(size: number | null): string | null {
  if (size === null) return null;
  return size < 8 ? 'small' : size <= 20 ? 'medium' : 'large';
}

/** Shared family color palette used across Performance and Gallery pages. */
export const FAMILY_PALETTE = [
  '#1d4ed8',
  '#b45309',
  '#0f766e',
  '#be123c',
  '#6d28d9',
  '#3f6212',
  '#0369a1',
  '#9a3412',
] as const;

/** Alphabetical family comparator that always places "Other" last. */
export function compareFamilies(a: string, b: string): number {
  if (a === b) return 0;
  if (a === 'Other') return 1;
  if (b === 'Other') return -1;
  return a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' });
}

/** Deterministic family -> color map so families match across Performance and Gallery. */
export function familyColorMap(families: Iterable<string>): Map<string, string> {
  const ordered = [...new Set(families)].sort(compareFamilies);
  return new Map(ordered.map((f, i) => [f, FAMILY_PALETTE[i % FAMILY_PALETTE.length]]));
}

/** Bit-width groups of the gallery's quant filter, lowest precision first. */
export const QUANT_GROUPS = [
  { key: '2-bits', label: '2-bits' },
  { key: '3-bits', label: '3-bits' },
  { key: '4-bits', label: '4-bits' },
  { key: '5-bits', label: '5-bits' },
  { key: '6-bits', label: '6-bits' },
  { key: '8-bits', label: '8-bits' },
  { key: '16-bits', label: '16-bits' },
] as const;

/** Map a detailed quant string ("gguf-Q4_K_M", "basalt-NVFP4", "gguf-BF16") to its bit-width bucket. */
export function quantGroup(quant: string): string | null {
  const q = quant.toUpperCase();
  if (/(?:^|[-_])(?:BF16|FP16|F16)(?:$|[-_])/.test(q)) return '16-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q|NVFP|MXFP|FP|INT)8(?:$|[-_])/.test(q)) return '8-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q)6(?:$|[-_])/.test(q)) return '6-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q)5(?:$|[-_])/.test(q)) return '5-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q|NVFP|MXFP|FP|INT)4(?:$|[-_])/.test(q)) return '4-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q)3(?:$|[-_])/.test(q)) return '3-bits';
  if (/(?:^|[-_])(?:I?Q|T?Q)2(?:$|[-_])/.test(q)) return '2-bits';
  return null;
}

/** "Ollama 0.40.13" from "ollama@v0.40.13". */
export function runtimeName(model: GalleryModel): string {
  const [name, version] = model.runtime.split('@');
  if (!name) return '';
  return [name[0].toUpperCase() + name.slice(1), version?.replace(/^v/, '')].filter(Boolean).join(' ');
}

/** "2× RTX 5060 Ti (32 GB VRAM), 64 GB RAM" — the hardware line without the tier's name. */
export function hardwareLine(model: GalleryModel): string {
  return (model.hardware ?? '').replace(/^.*?—\s*/, '') || model.hw_profile;
}

/** The one hardware every row ran on, or null when rows differ. */
export function sharedHardware(data: GalleryData): string | null {
  const all = new Set(data.models.map(hardwareLine));
  return all.size === 1 ? [...all][0] : null;
}

/** "262k" — a context window in thousands of tokens. */
export function formatContext(tokens: number): string {
  return `${Math.round(tokens / 1024)}k`;
}

/** Share of the output (by characters) that was thinking, 0 to 1; null when unknown. */
export function thinkingShare(cells: GalleryCell[]): number | null {
  let thinking = 0;
  let total = 0;
  for (const c of cells) {
    const out = c.run?.output;
    if (!out) continue;
    thinking += out.thinking_chars;
    total += out.thinking_chars + out.answer_chars;
  }
  return total > 0 ? thinking / total : null;
}

/** The context window of a row's builds, when they all used the same one. */
export function rowContext(cells: GalleryCell[]): number | null {
  const all = new Set(cells.map((c) => c.run?.num_ctx ?? null));
  const only = all.size === 1 ? [...all][0] : null;
  return only ?? null;
}

export function formatNumber(x: number | null | undefined, digits = 0): string {
  if (x === null || x === undefined) return '—';
  return x.toLocaleString('en-US', { maximumFractionDigits: digits });
}

/** "57 min · 74,421 tokens out (1,284 in) · 280 Wh at the wall" — what a build cost, without the price. */
export function formatCostLine(cost: CellCost): string {
  const bits: string[] = [];
  if (cost.duration_s !== null && cost.duration_s !== undefined) bits.push(formatDuration(cost.duration_s));
  if (cost.tokens_out !== null && cost.tokens_out !== undefined) {
    const tokensIn = cost.tokens_in === null ? '' : ` (${formatNumber(cost.tokens_in)} in)`;
    bits.push(`${formatNumber(cost.tokens_out)} tokens out${tokensIn}`);
  }
  if (cost.energy) {
    const where = cost.energy.basis === 'wall' ? 'at the wall' : cost.energy.basis;
    bits.push(`${formatWattHours(cost.energy.kwh)} ${where}`);
  }
  if (cost.usd !== null && cost.usd !== undefined) bits.push(`$${formatNumber(cost.usd, 4)}`);
  return bits.join(' · ');
}

export function buildEvidenceChips(cell: GalleryCell): EvidenceChip[] {
  const chips: EvidenceChip[] = [];
  const e = cell.evidence ?? {};
  const add = (label: string, tone: EvidenceChip['tone'] = 'neutral') => {
    chips.push({ label, tone });
  };

  if (cell.natural_stop === false) {
    add(`stopped by the time limit (${cell.finish_reason || 'wall clock'})`, 'warn');
  }
  if (e.console_errors && !buildError(cell)) {
    add(`${e.console_errors} console error${e.console_errors === 1 ? '' : 's'}`, 'bad');
  }
  if (e.blocked_requests) add(`${e.blocked_requests} network request(s) blocked`, 'warn');
  if (e.resource_errors) add(`${e.resource_errors} missing resource(s)`, 'warn');
  if ((e.overflow_x_px ?? 0) > 8) add(`overflow ${e.overflow_x_px}px`, 'bad');
  if (e.think?.unclosed_think) add('unclosed <think>', 'warn');

  if (e.voxel_stats) {
    const vs = e.voxel_stats;
    add(`${formatNumber(vs.voxels)} voxels`);
    if (vs.span && vs.span.length === 3 && vs.voxels > 0) {
      add(`${vs.span[0]}×${vs.span[1]}×${vs.span[2]}`);
    }
    add(`${formatNumber(vs.unique_colors)} colour${vs.unique_colors === 1 ? '' : 's'}`);
    if ((vs.clipped_voxels ?? 0) > 0) {
      add(`${formatNumber(vs.clipped_voxels)} voxels outside the grid, dropped`, 'warn');
    }
    if (vs.materials) {
      const mats = vs.materials;
      const hasSpecial =
        (mats.metal ?? 0) > 0 || (mats.glass ?? 0) > 0 || (mats.emissive ?? 0) > 0;
      if (hasSpecial) {
        const parts = (['matte', 'metal', 'glass', 'emissive'] as const)
          .filter((k) => (mats[k] ?? 0) > 0)
          .map((k) => `${k} ${formatNumber(mats[k])}`);
        if (parts.length > 0) add(`materials: ${parts.join(', ')}`);
      }
    }
  }

  if (e.task_check && e.task_check.kind) {
    const tc = e.task_check;
    if (tc.kind === 'voxel_stats') {
      // The outcome label and its detail line already say how the check went.
    } else if (tc.kind === 'text_numbers') {
      add(`data check: ${tc.found}/${tc.expected} values found`);
    } else if (tc.kind === 'frames_differ') {
      add(`motion: ${((tc.diff_share ?? 0) * 100).toFixed(1)}% of pixels move`);
    } else if (tc.kind === 'marker') {
      add(tc.found ? 'marker found' : 'marker missing');
    }
  }

  return chips;
}
