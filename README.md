# Dauntless Dev — Portfolio

A responsive, multi-page portfolio for Dauntless Dev, built with plain HTML, CSS and JavaScript for GitHub Pages.

## Features

- Separate Home, About, Projects, Contact and individual project case-study pages.
- Four switchable themes: Dark Tech, Minimalist Premium, Modern Creative and Cyberpunk.
- Theme preference is saved in the visitor's browser and shared across pages.
- Searchable and filterable project directory loaded from `data/projects.json`.
- Project case studies link to their source repositories and available live demos.
- Responsive navigation and reduced-motion support.
- Automated checks for page language and descriptions, safe external links, project status labels and HTTPS demo URLs.
- No runtime build step or framework; Node is used only for dependency-free validation.

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project status and review

Project entries are labelled according to their current state. Experiments and prototypes are not presented as production-ready products.

Nkiru's Kitchen has a public GitHub Pages demo: https://richardsyops.github.io/Nkiru-s-Kitchen/. Its menu, shared basket, checkout confirmation and order tracker are client-side demonstrations. It does not send real orders, process payments or connect to a restaurant backend. Menu prices, location, opening hours and delivery fee are illustrative.

The Contact page links to the GitHub profile rather than displaying an unverified email address or a non-functional form.

## Deployment

This portfolio is configured for GitHub Pages from the root of the `main` branch. Review changes on a feature branch, run `npm test` and `npm run check`, then merge when ready.
