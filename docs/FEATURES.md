# NEXUS Gaming

A responsive gaming dashboard built with HTML, CSS and vanilla JavaScript. Six fictional games have original SVG artwork. All match history, players and rankings are seeded or simulated demonstration data; no gaming account or network service is connected.

## Run locally

Open `index.html` in a modern browser, or serve the folder:

```sh
python3 -m http.server 8083
```

Visit <http://localhost:8083>. No installation, build tools, accounts, external fonts, libraries or APIs are needed. Artwork is bundled locally.

## Explore the dashboard

- **Overview:** lifetime stats, a featured game, an interactive performance chart, player level, game rotation, recent sessions and a three-session objective.
- **Game library:** combine search, genre and installed/favourite filters; sort by recent play, name or hours. Favourites persist. “Install demo” toggles local readiness without downloading any game.
- **My statistics:** filter sample history by game, choose 7/30/90 days and select XP, win rate or hours. Periods aggregate actual seeded numbers rather than changing only labels. Click or tap chart points; focus a point and use arrow keys, Enter or Space. Expand “View chart data” for an accessible table.
- **Leaderboards:** toggle Global/Friends and sort by season points, wins or win rate. Your player row uses the same live profile and session totals as the dashboard. Rankings reorder when the underlying values change.
- **Achievements:** view all, unlocked or in-progress milestones. Sessions, victories, XP and favourites drive the progress bars. Newly earned milestones add in-app notifications when enabled.
- **Settings:** change your name, tagline, accent colour, density, sidebar state, reduced motion and in-app notification badges. Save or restore defaults without deleting game progress.
- **Profile and notifications:** open your player card from either avatar. Read updates and mark them as read.

## Demo sessions and progression

“Play demo” opens a game sheet. Choose ranked or casual and press “Simulate a session.” No actual game is launched. The deterministic simulation creates a victory or defeat, kills/deaths, duration and XP. The result updates playtime, lifetime stats, XP level, recent matches, the matching local date in chart data, achievements and season points.

The starting profile is level 42 at 41,850 XP. Each 1,000 XP advances a level. Seeded lifetime totals, 90-day analytics and eight example matches are separate sample datasets; they illustrate different reporting windows rather than representing a full match ledger. Newly simulated sessions are added consistently to each relevant view. Chart labels and stored sessions use local calendar dates. Retained sessions from today, yesterday or earlier merge into the matching day whenever it falls inside the selected 7/30/90-day window; future and out-of-window dates do not contribute. Daily rows use local noon so date buckets stay aligned across daylight-saving changes. Season points reward participation, including in casual demos.

The history retains the latest 100 simulated sessions, and totals are derived from that retained history. A separately saved, validated safe-integer session sequence keeps deterministic results advancing after the 100-row history limit. This keeps the teaching example bounded; it is not an unlimited production event log. Achievements reflect current progress, so removing favourite games can reduce the curator milestone.

## Code map

- `index.html`: semantic app shell, six hash-navigated views, forms and native dialogs.
- `styles.css`: dark purple/blue design tokens, responsive sidebar and dashboard grids, charts and motion preferences.
- `app.js`: fictional game data, storage validation, icons, deterministic analytics, routing, chart renderer, sessions and progression.
- `assets/`: original SVG hero and cover art, favicon and attribution.

`nexus-gaming-v1` stores settings, installed/favourite IDs, recent demo sessions, the simulation sequence and notifications. Stored values are validated, trimmed and bounded. Invalid JSON or blocked storage falls back to a usable in-memory dashboard. User-editable profile text is escaped before HTML interpolation; other profile updates use `textContent`. Clear that key in browser storage to reset all progress.

Native dialogs provide focus trapping and Escape. Navigation has accessible labels when collapsed, closed mobile navigation is inert, the open drawer contains keyboard focus and returns it on Escape, resizing synchronizes navigation accessibility, the current page is announced, modal close controls receive initial focus, keyboard chart interactions have text equivalents, and the layout honours both system and saved reduced-motion preferences.

## Try these flows

1. Simulate three sessions. Confirm the overview, XP, recent history, standings and Triple Play milestone update.
2. Switch chart metrics and date ranges; inspect a point using the keyboard and expand the data table.
3. Search the library, filter by genre, favourite three games, then inspect The curator achievement.
4. Install Deep Signal’s local demo and launch a simulated session.
5. Compare Global and Friends leaderboards, then sort by win rate.
6. Save a new profile name, cyan accent and compact layout, reload, then restore defaults.
7. Mark notifications as read; collapse the desktop sidebar and use the mobile navigation at narrow widths.

All interactions stay on this device. There is no authentication, executable game, real multiplayer service, live leaderboard, payment or external communication.
