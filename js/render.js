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

export function renderSite(site) {
  document.title = site.title;

  setText('brand-name', site.brand);
  setText('entrance-brand', site.brand);
  setText('tagline-ja', site.taglineJa);
  setText('tagline-en', site.taglineEn);
  setText('entrance-lead', site.entranceLead);
  setText('scroll-cue', site.scrollCue);

  const emblem = document.getElementById('entrance-emblem');
  if (emblem && site.emblem) {
    emblem.src = site.emblem.image;
    emblem.width = site.emblem.width;
    emblem.height = site.emblem.height;
    emblem.alt = site.emblem.alt;
  }

  const nav = document.getElementById('site-nav');
  if (nav && Array.isArray(site.nav)) {
    nav.replaceChildren(...site.nav.map((item) => {
      const link = makeEl('a', null, item.label);
      link.href = item.href;
      return link;
    }));
  }

  const world = site.world || {};
  setText('world-title', world.sectionTitle);
  setText('world-lead', world.sectionLead);
  setText('world-cafe-title', world.title);

  const paragraphs = document.getElementById('world-paragraphs');
  if (paragraphs && Array.isArray(world.paragraphs)) {
    paragraphs.replaceChildren(...world.paragraphs.map((text) => makeEl('p', null, text)));
  }

  const kardia = world.kardia || {};
  const image = document.getElementById('kardia-image');
  if (image) {
    image.src = kardia.image;
    image.width = kardia.width;
    image.height = kardia.height;
    image.alt = kardia.imageAlt;
  }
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

  const top = makeEl('div', 'tool-card-top');
  top.appendChild(makeEl('p', 'tool-category', item.category));

  const highlights = makeEl('ul', 'tool-highlights');
  (item.highlights || []).forEach((text) => highlights.appendChild(makeEl('li', null, text)));

  const links = makeEl('div', 'tool-links');
  links.append(
    buildToolLink('リポジトリ', item.repoUrl),
    buildToolLink('リリース', item.releaseUrl),
  );

  card.append(
    top,
    makeEl('h3', 'tool-name', item.name),
    makeEl('p', 'tool-summary', item.summary),
    highlights,
    links,
  );
  return card;
}

function buildToolLink(label, href) {
  const link = makeEl('a', 'tool-link', label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}