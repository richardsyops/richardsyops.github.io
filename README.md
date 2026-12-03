# Richard Dev — Portfolio

A responsive portfolio for Richard Oladele, presenting selected software projects, web experiences and creative capabilities.

## Featured work

- Family Location Tracker — a separate safety-focused project, shown with its current in-development status.
- Multi-LLM Unified Workspace — experimental Python/FastAPI workspace with model fallback and chat sessions.
- JAMB CBT Practice Simulator — browser-based exam practice tool; not an official JAMB service.
- Nkiru's Kitchen — Nigerian restaurant website concept; no live ordering or payment service.
- OYSCATECH ResourcesHub — independent student-led academic resource platform foundation; not an official institutional website.

## Run locally

No build tools or package installation required.

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

- Verify every project status and public repository link.
- Add a verified professional contact channel when ready.
- Add screenshots captured from working builds, not mockups presented as live software.
- Keep experimental projects clearly labelled.
- Do not imply institutional endorsement for student-led projects without written authorization.

## Deploy with GitHub Pages

1. Keep the site files in the root of the `richardsyops.github.io` repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`.
4. The site should be available at `https://richardsyops.github.io`.

## Project structure

- `index.html` — page content and structure.
- `styles.css` — layout, typography, responsive styling.
- `script.js` — mobile navigation and dynamic footer year.

Google Fonts are loaded remotely with system fallbacks.
