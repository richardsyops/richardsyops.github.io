# Dauntless Dev — Portfolio

A responsive, multi-page portfolio for Dauntless Dev, built with plain HTML, CSS and JavaScript for GitHub Pages.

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

The active Family Location Tracker repository is [Team-Daredevil/Family-location-tracker-](https://github.com/Team-Daredevil/Family-location-tracker-). Background SOS notifications remain in review and require VAPID configuration, deployment and real-device testing before release.

The Nkiru's Kitchen case study reflects the multi-page concept and labels the order form as a non-sending demo. The Contact page links to the GitHub profile rather than displaying an unverified email address or a non-functional form.

## Deployment

GitHub Pages can serve this repository directly from the root of the `main` branch. Review the feature branch, test all pages and themes, then merge when ready.


## Additional project case studies

- [Zicora Local Desktop Assistant](https://github.com/richarddeveops/agent-ai) — local Linux assistant with session persistence, provider fallback and approval-gated tools.
- [FocusForge Study Hub](https://github.com/richarddeveops/focusforge-study-hub) — local-first study planner with tasks, a focus timer and progress tracking.
- [OYSCATECH ResourcesHub](https://github.com/richarddeveops/oyscatech-resourceshub) — independent student-led academic resources and campus information platform foundation.

These source repositories are hosted on the owner's alternate GitHub account. Their case studies state their local-only and experimental limitations explicitly.
