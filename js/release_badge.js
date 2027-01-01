const CACHE_PREFIX = 'ethereal:release:';
const CACHE_TTL_MS = 15 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

export async function hydrateReleaseBadges(visibleTools) {
  if (!Array.isArray(visibleTools)) return;

  await Promise.all(visibleTools.map(async (item) => {
    if (!item || typeof item.id !== 'string' || typeof item.repo !== 'string') return;
    const tag = await fetchLatestTag(item.repo);
    if (typeof tag !== 'string' || tag === '') return;
    attachBadge(item.id, tag);
  }));
}

async function fetchLatestTag(repo) {
  const cacheKey = CACHE_PREFIX + repo;
  const cached = readCache(cacheKey);
  if (typeof cached === 'string') return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data.tag_name !== 'string') return null;
    writeCache(cacheKey, data.tag_name);
    return data.tag_name;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function readCache(key) {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.tag !== 'string') return null;
    if (typeof parsed.ts !== 'number' || Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.tag;
  } catch {
    return null;
  }
}

function writeCache(key, tag) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify({ tag, ts: Date.now() }));
  } catch {
    /* sessionStorage unavailable: run without cache */
  }
}

function attachBadge(toolId, tag) {
  const card = document.querySelector(`.tool-card[data-tool-id="${toolId}"]`);
  if (!card) return;
  const top = card.querySelector('.tool-card-top');
  if (!top || top.querySelector('.release-badge')) return;
  const badge = document.createElement('span');
  badge.className = 'release-badge';
  badge.textContent = tag;
  top.appendChild(badge);
}