import type { APIContext } from 'astro';
import { allArticles, formatDate } from '../lib/articles';
import { antHref, antQuantName, antsData, sortAntModels } from '../lib/ants';
import { cellsForModel, galleryData, quantName, rowVisualScore } from '../lib/gallery';
import { performanceData } from '../lib/performance';

function bestSpeed(
  perf: Record<string, Record<string, Record<string, number>>>,
  tier: string,
  ctx: string,
): { tps: number; runtime: string } | null {
  const byRt = perf[tier];
  if (!byRt) return null;
  let best: { tps: number; runtime: string } | null = null;
  for (const rt of ['llama.cpp', 'ollama', 'basalt']) {
    const val = byRt[rt]?.[ctx];
    if (typeof val === 'number' && (!best || val > best.tps)) {
      best = { tps: val, runtime: rt };
    }
  }
  return best;
}

export async function GET(context: APIContext) {
  const site = context.site!.href.replace(/\/$/, '');
  const gData = galleryData();
  const aData = antsData();
  const pData = performanceData();
  const articles = await allArticles();
  const totalTasks = gData.suite.tasks.length;
  const ctxKeys = pData.contexts.map((c) => c.key);

  const points = gData.models
    .map((m) => {
      const perf = pData.models[`${m.label}|${m.quant}`];
      if (!perf) return null;
      const cells = cellsForModel(gData, m.id);
      const vs = rowVisualScore(cells, gData.suite.tasks);
      const clean = [...cells.values()].filter((c) => c.verdict === 'delivered').length;
      return {
        label: m.label,
        quant: quantName(m),
        overall: Number(vs.overall.toFixed(1)),
        clean,
        total: totalTasks,
        perf,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.overall - a.overall || a.label.localeCompare(b.label));

  const lines: string[] = [
    '# Auralis Lab Bench — Full Measured Dataset',
    '',
    `Source: ${site}/`,
    `Author: Léo Cances (https://auralis-lab.com/)`,
    `Index built: ${pData.built_at ?? 'unknown'}`,
    `Models measured: ${points.length}`,
    '',
    'All decode speeds are median single-stream output tokens/s on the fastest stock runtime (llama.cpp, Ollama, or Basalt).',
    `Gallery score is the vision-judged average across ${totalTasks} one-shot 3D voxel scenes (crashed/unjudged = 0%).`,
    '',
  ];

  for (const prof of pData.profiles) {
    lines.push(`## ${prof.label} (${prof.description})`);
    lines.push('');
    lines.push(`| Model | Quant | Gallery | Clean | ${ctxKeys.join(' | ')} |`);
    lines.push(`| --- | --- | --- | --- | ${ctxKeys.map(() => '---').join(' | ')} |`);
    for (const p of points) {
      const speeds = ctxKeys.map((ctx) => {
        const s = bestSpeed(p.perf, prof.id, ctx);
        return s ? `${s.tps.toFixed(1)}` : '—';
      });
      if (speeds.every((v) => v === '—')) continue;
      lines.push(`| ${p.label} | ${p.quant} | ${p.overall}% | ${p.clean}/${p.total} | ${speeds.join(' | ')} |`);
    }
    lines.push('');
  }

  if (aData && aData.models.length > 0) {
    lines.push('## Ant Colony 3D Simulation Benchmark');
    lines.push('');
    lines.push(
      `URL: ${site}/gallery/ants/ (0 = random ${aData.calibration.hidden_random_mean ?? 28.95} pts, 100 = reference ${aData.calibration.hidden_reference_mean ?? 2002.5} pts)`,
    );
    lines.push('');
    lines.push('| Model | Quant | Median Brain | Peak Attempt | Improved | Parts (land/things/ant/brain) | Viewer |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- |');
    for (const m of sortAntModels(aData.models)) {
      const med = m.brain.median_score !== null ? m.brain.median_score.toFixed(1) : 'compile fail';
      const peak = m.brain.max_score !== null ? m.brain.max_score.toFixed(1) : '—';
      const parts = [m.parts.land, m.parts.things, m.parts.ant, m.parts.brain]
        .map((ok) => (ok ? 'pass' : 'fail'))
        .join('/');
      lines.push(
        `| ${m.label} | ${antQuantName(m.quant)} | ${med} | ${peak} | ${m.brain.improved_attempts}/${m.brain.attempts} | ${parts} | ${site}${antHref(m)} |`,
      );
    }
    lines.push('');
  }

  lines.push('## Deep-Dive Benchmark Articles');
  lines.push('');
  for (const a of articles) {
    lines.push(`### ${a.data.title}`);
    lines.push(`- URL: ${site}/${a.id}/`);
    if (a.data.date) lines.push(`- Date: ${formatDate(a.data.date)}`);
    if (a.data.setup) lines.push(`- Setup: ${a.data.setup}`);
    if (a.data.model) lines.push(`- Model: ${a.data.model}`);
    lines.push(`- Summary: ${a.data.description}`);
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
