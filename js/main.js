import { renderSite, renderPhilosophy, renderTools } from './render.js';
import { initAmbient } from './ambient.js';
import { hydrateReleaseBadges } from './release_badge.js';

const FALLBACK_TEXT = '最新の案内データの読み込みに失敗したため、静的な案内を表示しています。';

async function fetchJson(path) {
  const res = await fetch(path);
  if (!res.ok) {
    throw new Error(`Failed to load ${path}: ${res.status}`);
  }
  return res.json();
}

function showFallbackNotice() {
  const notice = document.getElementById('fallback-notice');
  if (!notice) return;
  notice.textContent = FALLBACK_TEXT;
  notice.hidden = false;
}

async function boot() {
  initAmbient();
  try {
    const [site, philosophy, tools] = await Promise.all([
      fetchJson('content/site.json'),
      fetchJson('content/philosophy.json'),
      fetchJson('content/tools.json'),
    ]);

    renderSite(site);
    renderPhilosophy(philosophy);
    const visibleTools = renderTools(tools);

    const notice = document.getElementById('fallback-notice');
    if (notice) notice.hidden = true;

    hydrateReleaseBadges(visibleTools).catch(() => {});
  } catch {
    showFallbackNotice();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { boot(); });
} else {
  boot();
}