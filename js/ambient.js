const REVEAL_SELECTOR = '[data-reveal]';
const SECTION_IDS = ['entrance', 'philosophy', 'tools', 'world'];

export function initAmbient() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  initScrollReveal(reducedMotion);
  if ('IntersectionObserver' in window) {
    initActiveNav();
  }
}

function initScrollReveal(reducedMotion) {
  const targets = document.querySelectorAll(REVEAL_SELECTOR);
  if (targets.length === 0) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('js-reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((target) => observer.observe(target));
}

function initActiveNav() {
  const sections = SECTION_IDS
    .map((id) => document.getElementById(id))
    .filter((section) => section !== null);
  if (sections.length === 0) return;

  const visibleSections = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        visibleSections.add(entry.target.id);
      } else {
        visibleSections.delete(entry.target.id);
      }
    });

    const activeId = SECTION_IDS.find((id) => visibleSections.has(id));
    if (!activeId) return;

    document.querySelectorAll('#site-nav a').forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
  });

  sections.forEach((section) => observer.observe(section));
}