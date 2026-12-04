# Dauntless Dev — Portfolio

A responsive, multi-page portfolio for Dauntless Dev, built with plain HTML, CSS and JavaScript for GitHub Pages.

## Features

- Separate Home, About, Projects, Contact and individual project case-study pages.
- Four switchable themes: Dark Tech, Minimalist Premium, Modern Creative and Cyberpunk.
- Theme preference is saved in the visitor's browser and shared across pages.
- Searchable and filterable project directory loaded from `data/projects.json`.
- Project case studies link to their source repositories where the correct public repository is available.
- Responsive navigation and reduced-motion support.
- No runtime build step or framework; Node is used only for dependency-free validation.

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project status and review

Project entries are labelled according to their current state. Experiments and prototypes are not presented as production-ready products.

The Nkiru's Kitchen case study describes the current landing-page concept. A multi-page menu revision is in review, and its order summary remains a local demonstration only; it does not submit a real order.

## Deployment

GitHub Pages can serve this repository directly from the root of the `main` branch.
