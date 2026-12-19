# Kishan Kunwar — Portfolio

A responsive personal portfolio website featuring project highlights, travel stories, photo galleries, and contact information.

## Built with

- HTML
- CSS
- Vanilla JavaScript

There is no build step or package installation required.

## Run locally

Open `index.html` in a browser, or serve the project directory locally:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Project structure

- `index.html` — Portfolio landing page
- `blog.html` — Travel story page
- `css/styles.css` — Site styles
- `js/script.js` — Portfolio interactions and story cards
- `js/insights-data.js` — Travel story content and gallery data
- `js/blog.js` — Travel story page rendering
- `assets/images/` — Photos and image placeholders

To update travel stories, edit `js/insights-data.js`. Each story uses a unique `id`, and can include a `gallery` array of image paths.

## Requirements

No Python packages are required. Python's built-in HTTP server is optional and used only to preview the site locally.
