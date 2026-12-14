import { formatCents } from './gallery-format';

const STORAGE_KEY = 'gallery-kwh-eur';

export function initGalleryKwhControl(): void {
  const slider = document.getElementById('gallery-kwh') as HTMLInputElement | null;
  const label = document.getElementById('gallery-kwh-label');
  if (!slider || !label) return;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = Number.parseFloat(saved);
      if (Number.isFinite(parsed)) {
        const clamped = Math.min(0.5, Math.max(0.1, parsed));
        slider.value = clamped.toFixed(2);
      }
    }
  } catch {
    // Storage may be unavailable in restricted contexts.
  }

  const refresh = () => {
    const price = Number.parseFloat(slider.value);
    if (!Number.isFinite(price)) return;
    label.textContent = `${price.toFixed(2)} €/kWh`;
    for (const span of document.querySelectorAll<HTMLElement>('[data-kwh]')) {
      const kwh = Number.parseFloat(span.dataset.kwh ?? '');
      if (!Number.isFinite(kwh)) continue;
      span.textContent = formatCents(kwh, price);
    }
  };

  slider.addEventListener('input', () => {
    try {
      localStorage.setItem(STORAGE_KEY, slider.value);
    } catch {
      // Ignore storage errors.
    }
    refresh();
  });

  refresh();
}

export function initRawOutputLoaders(): void {
  for (const pre of document.querySelectorAll<HTMLPreElement>('pre[data-raw-url]')) {
    const url = pre.dataset.rawUrl;
    if (!url) continue;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        pre.textContent = text;
      })
      .catch(() => {
        pre.textContent = '(could not load raw output)';
      });
  }
}
