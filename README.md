# NEXUS Gaming

An interactive gaming dashboard with local progression, SVG analytics, a fictional library and configurable settings.

An independent, AI-assisted frontend demonstration built with **HTML, CSS and vanilla JavaScript**. No framework, build step, backend or API keys are required for the application. Optional visitor analytics is configured separately.

**Live demo:** [NEXUS Gaming](https://kwondongha0219-dev.github.io/nexus-gaming/)

Published from `main / (root)` on GitHub Pages. Verified December 8, 2026.

## Features

- Six hash-routed dashboard views with an accessible responsive sidebar.
- Interactive 7/30/90-day SVG charts with game/metric filters and keyboard point inspection.
- Six fictional games, search/filter/sort controls and persistent favorites/demo readiness.
- Simulated sessions updating XP, history, standings and achievements.
- Profile, display preferences, in-app notifications and eight achievement milestones.

## Run locally

Open `index.html` directly, or run a local server from the repository root for consistent browser storage:

```sh
python3 -m http.server 8083 --bind 127.0.0.1
```

Open <http://127.0.0.1:8083>. Stop the server with Ctrl+C. Python is an optional preview convenience, not a deployed dependency.

## Tests

Optional development tests use Node.js 20 or newer; visitors do not need Node:

```sh
node --test tests/*.test.cjs
```

The suite covers application logic, storage recovery and deployment integrity without installing packages. See [validation notes](docs/VALIDATION.md) for results and scope, and the [feature guide](docs/FEATURES.md) for implementation details and manual scenarios.

## GitHub Pages

This repository is ready for static branch publishing. `index.html` is at the root, asset URLs are relative and `.nojekyll` disables unnecessary Jekyll processing. No build command, custom domain, paid hosting or custom deployment workflow is needed.

To configure publishing after the initial commit/push, choose **Settings → Pages → Deploy from a branch → main → /(root) → Save**. Saving that setting publishes the site; later pushes to that branch will update it. Confirm the displayed URL in Pages settings after deployment completes.

GitHub Free supports Pages from public repositories. Publishing makes this source and its bundled assets public. Setup reference: [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Data and demo limits

All games, accounts, matches and standings are fictional or simulated. No executable game, actual download, multiplayer or gaming-account integration exists. Only the latest 100 simulated sessions are retained. Seeded reporting windows are illustrative rather than a complete event ledger.

`nexus-gaming-v1` stores locally entered profile preferences, demo readiness/favorites, retained sessions and notifications. Clear site data to reset the dashboard.

Browser data is local to the origin and is not included in the repository. All three project sites on the same GitHub Pages hostname share an origin; their storage keys are separate. Moving from localhost to Pages starts a separate storage context. These are independent demonstrations, not isolation boundaries for sensitive accounts.

## Project structure

- `index.html`
- `styles.css`
- `app.js`
- `assets/`
- `tests/`
- `docs/`
- `.nojekyll`

## Assets and attribution

Game and hero artwork consists of original bundled SVG scenes. See [asset credits](assets/SOURCES.txt). No external images or fonts are loaded.

A source-code license has not been selected; third-party asset terms remain separate. This project is a portfolio/learning demonstration, not a claim of unaided authorship or a production service.

## Visitor statistics

Cloudflare Web Analytics is configured for this project. Counts begin with this installation; past visits cannot be recovered. See [analytics setup and privacy details](docs/ANALYTICS.md). The free application works when tracking is disabled or blocked.
