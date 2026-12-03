# Richard Dev — Portfolio

A responsive, multi-page portfolio for Richard Oladele, built with plain HTML, CSS and JavaScript for GitHub Pages.

## Features

- Separate Home, About, Projects, Contact and individual project case-study pages.
- Four switchable themes: Dark Tech, Minimalist Premium, Modern Creative and Cyberpunk.
- Theme preference is saved in the visitor's browser and shared across pages.
- Searchable and filterable project directory loaded from `data/projects.json`.
- Project case studies link to their source repositories where the correct public repository is available.
- Responsive navigation and reduced-motion support.
- No build step, framework, backend or package installation.

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project status and review

Project entries are labelled according to their current state. Experiments and prototypes are not presented as production-ready products.

The current Family Location Tracker core version is still being developed in a local worktree. Its exact remote repository has not yet been confirmed, so the case study does not link the older prototype as if it were the current source.

The Contact page links to the verified GitHub profile rather than displaying an unconfirmed email address or a non-functional contact form.

## Deployment

GitHub Pages can serve this repository directly from the root of the `main` branch. Review the feature branch, test all pages and themes, then merge when ready.
