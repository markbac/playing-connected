# Playing connected

Tactics notes for an under-14 team playing 4-4-2 with a holding midfielder, with animated pitch diagrams you can drag, replay and scrub.

Plain static site: open `index.html` in a browser, or serve the folder with any web server.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page content and tabs |
| `css/base.css` | Colours, fonts, light/dark theme |
| `css/layout.css` | Header, tabs, cards and section layout |
| `css/diagrams.css` | Pitch diagrams, controls and print rules |
| `js/core.js` | Shared drawing helpers and the keyframe scene player (load first) |
| `js/stay-connected.js` | Draggable "Stay connected" team-shape diagram |
| `js/scenes.js` | Animated scenes (delay, play out, scan, carry, patterns, box, transitions, restarts, switch, full back and winger, outnumbered) |
| `js/risk-and-map.js` | "Where to take risks" slider and the pitch-zones map |
| `js/formation.js` | "Our 4-4-2" phases and player roles |
| `js/tabs.js` | Tab navigation and automatic links to the Principles of play tab |

`player.html` is the player version: tap a position for that player's job, written to them, and a "What would you do?" challenge (`js/player.js`, `css/player.css`). It reuses the scene data from `js/scenes.js`.

### Added in December 2026

Triangles, pressing as a team, the fast counter-attack, recovery runs, our corners, their corners, defending crosses, and throw-in movement (including a "standing still" version). Text sections on dribble, pass or carry, which way to show an attacker, talking to each other (a calls table on Habits), reading the opposition, and free kicks. The player page has 62 position-specific questions, at least 6 per position.

The player page also has a card for each position (job, three things with the ball, three without, calls to make and listen for, partner, and one "never"), with links to the animations that show each point. `#/team` is the whole plan on one page with the match-day checklist, and `#/print` lays out all seven cards plus the team rules on one landscape A4 sheet. The coach's Start here tab opens with the same one-page summary.

Navigation: on wide screens a contents sidebar (js/tabs.js) lists every section, grouped, and opens the current one to show its topics, highlighting the one you are reading. On phones and tablets a slim bar shows where you are and opens the same contents as a sheet. Principles of play reads as a guided sequence, with small still diagrams drawn by js/minis.js.

## PDFs

`pdf/` holds three documents made from the site itself: the coaches' notes, the players' guide and Principles of play. A GitHub Action (`.github/workflows/pdfs.yml`) rebuilds them whenever the site changes on `main`, and commits them if they come out different, so `git pull` before the next change. To build them yourself:

    python tools/make_pdfs.py

It needs Google Chrome and `pip install pymupdf`. Each animation becomes one still per version, with its captions as numbered steps. `tools/handout.js` and `tools/handout.css` do the conversion and are never loaded by the site.

## Hosting it yourself

`git pull`, to pick up the latest PDFs, then `tools/deploy.sh user@host`, which copies the last commit to `/opt/stacks/football` on a Docker host and serves it with nginx on port 8103.
