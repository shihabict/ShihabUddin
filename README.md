# Modular academic portfolio

This is your existing one-page portfolio, divided into manageable HTML fragments. The visible sections and text were retained from your uploaded HTML.

## File structure

- `index.html`: site-wide HTML shell, navigation, stylesheets, and section loading placeholders.
- `sections/home.html`: portrait, introduction, research interests and social icons.
- `sections/news.html`: news list.
- `sections/publications.html`: publication list.
- `sections/experience.html`: experience.
- `sections/service.html`: academic service.
- `sections/education.html`: education.
- `sections/projects.html`: selected projects.
- `sections/testimonials.html`: recommendations.
- `assets/css/style.css`: shared CSS copied from your current stylesheet.
- `assets/js/site.js`: fetches fragments and activates news/publications interactions.

## Images and other assets

The uploaded source references files under `assets/img/...` but no image files were supplied with this request. Copy your existing repository's `assets/img/` directory into this project. If you have other assets such as fonts, keep those directories as well.

## Run locally

Directly opening `index.html` with `file://` will not load HTML fragments in most browsers. Start a local server in the project directory:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/ in your browser.

## GitHub Pages

Push the contents of this folder to your chosen GitHub Pages publishing branch and keep the publishing folder as `/(root)`. GitHub Pages can serve static HTML fragments and client-side JavaScript; it cannot process server-side HTML includes. The loader here uses browser `fetch()` and requires no build step.

Keep `index.html` in the repository root. All link anchors, CSS, and image URLs resolve relative to `index.html` after fragments are inserted. Since content is inserted after page load, it is not included in the initial HTML response; a static-site generator is preferable if search indexing and no-JavaScript support become priorities.
