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
  initializeTestimonials();

  // The browser may handle initial anchors before content is inserted.
  if (window.location.hash) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }
}

function initializeNews() {
  const SHOW = 4;
  const items = [...document.querySelectorAll('#newsList .news-entry')];
  const toggle = document.getElementById('newsToggle');
  if (!toggle) return;

  items.slice(SHOW).forEach((item) => item.classList.add('news-hidden'));
  if (items.length <= SHOW) {
    toggle.hidden = true;
    return;
  }

  let expanded = false;
  toggle.addEventListener('click', () => {
    expanded = !expanded;
    items.slice(SHOW).forEach((item) => {
      item.classList.toggle('news-hidden', !expanded);
      item.classList.toggle('news-visible', expanded);
    });
    toggle.innerHTML = expanded ? 'Show less <span aria-hidden="true">↑</span>' : 'Show more <span aria-hidden="true">↓</span>';
    toggle.setAttribute('aria-expanded', String(expanded));
  });
}

function initializePublications() {
  document.querySelectorAll('ul.publications li').forEach((publication, index) => {
    publication.style.animationDelay = `${index * 0.08}s`;
  });
}

document.addEventListener('DOMContentLoaded', loadSections);

// Initialize after the HTML fragments have finished loading.
function initializeTestimonials() {
  const slider = document.querySelector('.testimonials-slider');
  if (!slider) return;
  const slides = [...slider.querySelectorAll('.testimonial-slide')];
  const dots = [...slider.querySelectorAll('.testimonial-dot')];
  const count = slider.querySelector('.testimonial-count');
  if (!slides.length) return;
  let active = 0;
  function show(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== active; });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', i === active ? 'true' : 'false');
    });
    if (count) count.textContent = `${active + 1} / ${slides.length}`;
  }
  slider.querySelector('.testimonial-prev')?.addEventListener('click', () => show(active - 1));
  slider.querySelector('.testimonial-next')?.addEventListener('click', () => show(active + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  show(0);
}
