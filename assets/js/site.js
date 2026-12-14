// GitHub Pages serves these HTML fragments as static files.
// When editing section content, change only the matching sections/*.html file.
async function loadSections() {
  const placeholders = [...document.querySelectorAll('[data-include]')];

  // Load in parallel; insert into the existing document order.
  await Promise.all(placeholders.map(async (placeholder) => {
    const path = placeholder.dataset.include;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const html = await response.text();
      placeholder.outerHTML = html;
    } catch (error) {
      console.error(`Failed to load ${path}:`, error);
      placeholder.innerHTML = `<p role="alert">Unable to load ${placeholder.dataset.section} section.</p>`;
    }
  }));

  initializeNews();
  initializePublications();

  // The browser may handle initial anchors before content is inserted.
  if (window.location.hash) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
}

function initializeNews() {
  const SHOW = 4;
  const items = [...document.querySelectorAll('#newsList li')];
  const toggle = document.getElementById('newsToggle');
  if (!toggle) return;

  items.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.06}s`;
    if (index >= SHOW) {
      item.classList.add('news-hidden');
      item.style.animation = 'none';
    }
  });
  if (items.length <= SHOW) {
    toggle.hidden = true;
    return;
  }

  let expanded = false;
  toggle.addEventListener('click', (event) => {
    event.preventDefault();
    expanded = !expanded;
    items.slice(SHOW).forEach((item) => {
      item.classList.toggle('news-hidden', !expanded);
      item.classList.toggle('news-visible', expanded);
    });
    toggle.textContent = expanded ? 'Show less' : 'Show more';
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  toggle.setAttribute('aria-expanded', 'false');
}

function initializePublications() {
  document.querySelectorAll('ul.publications li').forEach((publication, index) => {
    publication.style.animationDelay = `${index * 0.08}s`;
  });
}

document.addEventListener('DOMContentLoaded', loadSections);
