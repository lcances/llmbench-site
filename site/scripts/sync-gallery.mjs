import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = resolve(__dirname, '..');
const DEFAULT_SRC = resolve(SITE_DIR, '../../benchmark/site/staging/gallery');
const DEST_DIR = resolve(SITE_DIR, 'public/gallery');

const VENDORED_ASSETS = [
  'three.min.js',
  'THREE.LICENSE',
  'voxel-viewer.js',
  'ants-engine.js',
  'ants-reference.js',
  'ants-viewer.js',
];

const VOXEL_CSP =
  "default-src 'none'; " +
  "script-src 'self' 'unsafe-eval'; " +
  "style-src 'self' 'unsafe-inline'; " +
  "img-src 'self' data:; " +
  "connect-src 'none'";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function renderViewerHtml(code, assetsPrefix, title = 'Voxel viewer') {
  const prefix = assetsPrefix.replace(/\/+$/, '');
  const encoded = JSON.stringify(code).replace(/<\//g, '<\\/');
  const safeTitle = escapeHtml(title);
  return (
    '<!doctype html>\n' +
    '<html lang="en">\n' +
    '<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    `<meta http-equiv="Content-Security-Policy" content="${VOXEL_CSP}">\n` +
    `<title>${safeTitle}</title>\n` +
    '<style>\n' +
    'html, body { margin: 0; padding: 0; width: 100%; height: 100%; ' +
    'overflow: hidden; background: #e9eef4; }\n' +
    '</style>\n' +
    '</head>\n' +
    '<body>\n' +
    `<script type="application/json" id="voxel-source">${encoded}</script>\n` +
    `<script src="${prefix}/three.min.js"></script>\n` +
    `<script src="${prefix}/voxel-viewer.js"></script>\n` +
    '</body>\n' +
    '</html>\n'
  );
}

// The export ships 1280x800 PNG screenshots. The site serves them as WebP, plus
// a small thumbnail cropped to the build, which sits tiny in the full frame.
const THUMB = { width: 380, height: 240 }; // 2x the card's 190x120
const THUMB_MARGIN = 0.08;

/** Writes <name>.webp next to a PNG, removes the PNG, returns the new relative path. */
async function toWebp(rel) {
  const src = join(DEST_DIR, rel);
  const out = rel.replace(/\.png$/, '.webp');
  await sharp(src).webp({ quality: 88 }).toFile(join(DEST_DIR, out));
  rmSync(src);
  return out;
}

/**
 * A thumbnail of the build: the frame cropped to what differs from the
 * background, widened to the card's shape, never enlarged. A blank frame is
 * just scaled down.
 */
async function writeThumb(rel) {
  const src = join(DEST_DIR, rel);
  const out = join(dirname(rel), 'thumb.webp');
  const { width, height } = await sharp(src).metadata();
  const { info } = await sharp(src).trim({ threshold: 12 }).toBuffer({ resolveWithObject: true });
  const aspect = THUMB.width / THUMB.height;
  const grow = 1 + 2 * THUMB_MARGIN;
  let w = Math.max(info.width * grow, info.height * grow * aspect, THUMB.width);
  w = Math.min(w, width, height * aspect);
  const h = w / aspect;
  const cx = Math.abs(info.trimOffsetLeft ?? 0) + info.width / 2;
  const cy = Math.abs(info.trimOffsetTop ?? 0) + info.height / 2;
  const left = Math.round(Math.min(Math.max(cx - w / 2, 0), width - w));
  const top = Math.round(Math.min(Math.max(cy - h / 2, 0), height - h));
  await sharp(src)
    .extract({ left, top, width: Math.floor(w), height: Math.floor(h) })
    .resize(THUMB.width, THUMB.height)
    .webp({ quality: 86 })
    .toFile(join(DEST_DIR, out));
  return out;
}

/** Converts every screenshot of the export and points the data at the new files. */
async function convertShots(data) {
  const converted = new Map();
  const webp = async (rel) => {
    if (!rel || !rel.endsWith('.png')) return rel;
    if (!converted.has(rel)) converted.set(rel, await toWebp(rel));
    return converted.get(rel);
  };
  for (const cell of data.cells) {
    const a = cell.assets;
    const thumbSource = a.thumb;
    if (thumbSource && existsSync(join(DEST_DIR, thumbSource))) a.thumb = await writeThumb(thumbSource);
    a.full = await webp(a.full);
    for (const angle of a.angles ?? []) angle.src = await webp(angle.src);
    await webp(thumbSource);
  }
}

async function main() {
  const srcArg = process.argv[2];
  const srcDir = srcArg ? resolve(process.cwd(), srcArg) : DEFAULT_SRC;
  const srcDataPath = join(srcDir, 'data', 'gallery-data.json');

  if (!existsSync(srcDataPath)) {
    console.error(`Error: gallery-data.json not found at ${srcDataPath}`);
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(readFileSync(srcDataPath, 'utf8'));
  } catch (err) {
    console.error(`Error: failed to parse ${srcDataPath}:`, err.message);
    process.exit(1);
  }

  if (
    !data ||
    typeof data !== 'object' ||
    !data.suite ||
    !Array.isArray(data.suite.tasks) ||
    !Array.isArray(data.models) ||
    !Array.isArray(data.cells)
  ) {
    console.error(`Error: invalid gallery-data.json schema at ${srcDataPath}`);
    process.exit(1);
  }

  // Cleanly replace shots/ and artifacts/ so removed models/tasks disappear.
  for (const dirName of ['shots', 'artifacts']) {
    const destSub = join(DEST_DIR, dirName);
    rmSync(destSub, { recursive: true, force: true });
    const srcSub = join(srcDir, dirName);
    if (existsSync(srcSub)) {
      cpSync(srcSub, destSub, { recursive: true });
    }
  }

  // gallery-data.json, with its screenshot paths pointing at the converted files.
  await convertShots(data);
  const destDataDir = join(DEST_DIR, 'data');
  mkdirSync(destDataDir, { recursive: true });
  writeFileSync(join(destDataDir, 'gallery-data.json'), JSON.stringify(data, null, 1) + '\n', 'utf8');

  const srcAntsData = join(srcDir, 'data', 'ants-data.json');
  if (existsSync(srcAntsData)) {
    cpSync(srcAntsData, join(destDataDir, 'ants-data.json'));
  }

  // Copy vendored 3D viewer assets when present (never index.html, gallery.js, gallery.css, etc.).
  const srcAssetsDir = join(srcDir, 'assets');
  const destAssetsDir = join(DEST_DIR, 'assets');
  mkdirSync(destAssetsDir, { recursive: true });
  for (const name of VENDORED_ASSETS) {
    const srcAsset = join(srcAssetsDir, name);
    if (existsSync(srcAsset)) {
      cpSync(srcAsset, join(destAssetsDir, name));
    }
  }

  // Fallback: generate viewer.html for any voxel cell that has artifact.js without viewer.html.
  const taskMap = new Map(data.suite.tasks.map((t) => [t.id, t]));
  for (const cell of data.cells) {
    const task = taskMap.get(cell.task);
    if (!task || task.kind !== 'voxel') continue;
    const cellArtDir = join(DEST_DIR, 'artifacts', cell.model, cell.task);
    const artifactJsPath = join(cellArtDir, 'artifact.js');
    const viewerHtmlPath = join(cellArtDir, 'viewer.html');
    if (existsSync(artifactJsPath) && !existsSync(viewerHtmlPath)) {
      const code = readFileSync(artifactJsPath, 'utf8');
      const html = renderViewerHtml(code, '../../../assets', `${cell.model} — ${task.title}`);
      writeFileSync(viewerHtmlPath, html, 'utf8');
    }
  }

  console.log(
    `Synced gallery: ${data.models.length} models, ${data.cells.length} cells, ${data.suite.tasks.length} tasks`
  );
}

await main();
