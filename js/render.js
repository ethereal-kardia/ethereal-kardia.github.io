function setText(id, value) {
  if (value === undefined || value === null) return;
  const node = document.getElementById(id);
  if (node) node.textContent = String(value);
}

function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setImgAttributes(img, src, width, height, alt) {
  if (!img) return;
  if (typeof src === 'string' && src !== '') img.src = src;
  if (typeof width === 'number') img.width = width;
  if (typeof height === 'number') img.height = height;
  if (typeof alt === 'string') img.alt = alt;
}

function setLink(id, label, href) {
  const node = document.getElementById(id);
  if (!node) return;
  if (typeof label === 'string' && label !== '') node.textContent = label;
  if (typeof href === 'string' && href !== '') node.href = href;
}

export function renderSite(site) {
  document.title = site.title;

  setText('brand-name', site.brand);
  setImgAttributes(
    document.getElementById('brand-emblem'),
    site.emblem && site.emblem.image,
  );

  const nav = document.getElementById('site-nav');
  if (nav && Array.isArray(site.nav)) {
    nav.replaceChildren(...site.nav.map((item) => {
      const link = makeEl('a', null, item.label);
      link.href = item.href;
      return link;
    }));
  }

  const hero = site.hero || {};
  setImgAttributes(
    document.getElementById('hero-image'),
    hero.image,
    hero.width,
    hero.height,
    hero.alt,
  );
  setText('hero-eyebrow', hero.eyebrow);
  setText('tagline-ja', site.taglineJa);
  setText('tagline-en', site.taglineEn);
  setText('entrance-lead', site.entranceLead);
  setLink('hero-primary-cta', hero.primaryCta, hero.primaryHref);
  setLink('hero-secondary-cta', hero.secondaryCta, hero.secondaryHref);

  const world = site.world || {};
  setText('world-title', world.sectionTitle);
  setText('world-lead', world.sectionLead);
  setText('world-cafe-title', world.title);

  const paragraphs = document.getElementById('world-paragraphs');
  if (paragraphs && Array.isArray(world.paragraphs)) {
    paragraphs.replaceChildren(...world.paragraphs.map((text) => makeEl('p', null, text)));
  }

  setImgAttributes(
    document.getElementById('world-cafe-image'),
    world.cafeImage,
    world.cafeImageWidth,
    world.cafeImageHeight,
    world.cafeImageAlt,
  );

  const kardia = world.kardia || {};
  setImgAttributes(
    document.getElementById('kardia-image'),
    kardia.image,
    kardia.width,
    kardia.height,
    kardia.imageAlt,
  );
  setText('kardia-name', kardia.name);
  setText('kardia-role', kardia.role);
  setText('kardia-note', kardia.note);

  const github = document.getElementById('footer-github');
  if (github && site.links) {
    github.href = site.links.github;
    github.textContent = site.links.githubLabel;
    github.target = '_blank';
    github.rel = 'noopener noreferrer';
  }
  setText('footer-copyright', site.footer && site.footer.copyright);
}

export function renderPhilosophy(philosophy) {
  setText('philosophy-title', philosophy.sectionTitle);
  setText('philosophy-lead', philosophy.sectionLead);

  const list = document.getElementById('philosophy-list');
  if (!list || !Array.isArray(philosophy.items)) return;

  list.replaceChildren(...philosophy.items.map((item) => {
    const card = makeEl('li', 'philosophy-card');
    card.dataset.id = item.id;
    card.append(
      makeEl('span', 'philosophy-number', item.number),
      makeEl('h3', 'philosophy-title', item.title),
      makeEl('p', 'philosophy-title-en', item.titleEn),
      makeEl('p', 'philosophy-body', item.body),
    );
    return card;
  }));
}

export function renderTools(tools) {
  setText('tools-title', tools.sectionTitle);
  setText('tools-lead', tools.sectionLead);

  const visibleItems = (tools.items || []).filter((item) => item.visible === true);
  const grid = document.getElementById('tools-grid');
  if (grid) {
    grid.replaceChildren(...visibleItems.map(buildToolCard));
  }
  return visibleItems;
}

function buildToolCard(item) {
  const card = makeEl('article', 'tool-card');
  card.dataset.toolId = item.id;

  const thumb = makeEl('img', 'tool-thumb');
  thumb.src = item.image;
  thumb.width = item.imageWidth;
  thumb.height = item.imageHeight;
  thumb.alt = item.imageAlt;
  thumb.loading = 'lazy';
  thumb.decoding = 'async';

  const category = makeEl('span', 'tool-category', item.category);
  const badges = makeEl('div', 'tool-media-badges');
  badges.appendChild(category);

  const media = makeEl('div', 'tool-media');
  media.append(thumb, badges);

  const icon = makeEl('img', 'tool-icon');
  icon.src = item.icon;
  icon.width = 44;
  icon.height = 44;
  icon.alt = '';
  icon.loading = 'lazy';
  icon.decoding = 'async';

  const name = makeEl('h3', 'tool-name', item.name);
  const headText = makeEl('div', 'tool-head-text');
  headText.appendChild(name);

  const head = makeEl('div', 'tool-head');
  head.append(icon, headText);

  const highlights = makeEl('ul', 'tool-highlights');
  (item.highlights || []).forEach((text) => highlights.appendChild(makeEl('li', null, text)));

  const links = makeEl('div', 'tool-links');
  links.append(
    buildToolLink('btn-card-primary', '最新リリース', item.releaseUrl),
    buildToolLink('btn-card-ghost', 'GitHub', item.repoUrl),
  );

  const body = makeEl('div', 'tool-body');
  body.append(head, makeEl('p', 'tool-summary', item.summary), highlights, links);

  card.append(media, body);
  return card;
}

function buildToolLink(variant, label, href) {
  const link = makeEl('a', `btn ${variant}`, label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}