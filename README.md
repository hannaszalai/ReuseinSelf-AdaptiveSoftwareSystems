# Reuse in Self-Adaptive Software Systems — Replication Package Site

Static GitHub Pages site that hosts the replication package / appendix for the SLR “Reuse in Self-Adaptive Software Systems.”

## Structure

- `index.html` — single-page site with all sections from the replication package prompt.
- `assets/css/styles.css` — minimal responsive styles.
- `assets/js/main.js` — lightweight enhancements (TOC toggle + copy citation).
- `files/` — materials referenced by the site (replication package zip, logs, CSVs, PDFs).

## Local preview

1. Clone the repository.
2. Serve the root directory with any static server, e.g. `python -m http.server 8000`.
3. Visit `http://localhost:8000`.

## Deployment

Enable GitHub Pages on the `main` branch using the root directory. The live site will be available at:

```
https://<username>.github.io/ReuseinSelf-AdaptiveSoftwareSystems/
```
