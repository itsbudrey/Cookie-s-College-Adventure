# Cookie's College Adventure

A web game that introduces new UIUC students to campus. Players follow Cookie, a hand-sewn gingerbread character, around a hand-drawn map of campus. At each location Cookie makes small choices (where to eat, what to do), and the player decides with her. Snapshots taken along the way are saved in the browser.

Built for CS 222 (Fall 2026), team 57. Originally proposed as "Cookie @ University."

## Who it is for

Incoming and first-semester UIUC freshmen who are unsure where to start on campus. It is meant to be playful and low-pressure, as an alternative to dense lists of campus information.

## How to run it

The game is plain HTML, CSS and JavaScript (ES modules) with no build step. Browsers block ES modules on `file://` pages, so serve the folder with any static server.

```
npm install
npx serve .
```

Open the address `serve` prints (usually http://localhost:3000). Add `?debug` to the URL to outline the map hotspots.

### Tests and checks

```
npm test          # Jest
npm run lint      # ESLint (also runs in GitHub Actions on every pull request)
npx prettier --write <file>   # formatting
```

## How it works

- `index.html` loads `js/main.js`, the entry point. It registers the map and building screens, then shows the start screen.
- The game is a single page. Each screen is a function that returns an HTML string, and `js/lib/router.js` renders it into `<div id="app">`.
- Buttons navigate with data attributes: `data-screen="..."` opens a screen, and `data-action="..."` runs a registered action (`back`, `restart`, `snapshot`, `travel`, ...). The router keeps a history stack for Back, and the loading screen is shown without being added to it.
- Progress is kept in the browser's Local Storage: the task list and the snapshots (stored as building ID plus scene ID, not images).

### Project layout

| Path | What it holds |
| --- | --- |
| `js/main.js` | Entry point: task tracker, map and building screens, the `snapshot` action, first screen |
| `js/lib/` | `router.js` (navigation), `taskStore.js` (tasks and progress), `snapshot.js` (saved snapshots), `locationStore.js` (Green Street lookups), `gameState.js` (saved game state module) |
| `js/ui/` | Shared UI: `screenParts.js` (page layout and buttons), `mapScreen.js`, `cookie.js`, `loadingScreen.js` |
| `js/screens/` | Screens: `start.js`, `travel.js` (loading transition), `greenStreet.js`, `isr.js` |
| `js/data/` | Data: `buildings.js` (map locations), `tasks.js` (task pool), `ids.js`, `greenStreet.js` |
| `css/`, `images/` | Styles and hand-drawn art |

## Current state

Implemented:

- Start screen, and a loading transition ("Heading to ...!") between the map and each building
- Hand-drawn campus map with four clickable locations: Krannert Center, Main Library, ISR Dining Hall and Green Street
- Cookie's speech bubble showing the next task, and a progress bar of completed snapshots
- Green Street: choose to eat, visit a cafe or shop, then pick a place
- ISR Dining Hall: a choice page and three station scenes (Saporito, Fusion, Grillworks)
- Camera button that saves a snapshot and completes the matching task
- Progress that survives a page refresh

Known limitations (stretch goals from the proposal that are not implemented):

- Customization for Cookie's outfit
- More locations beyond the four on the map
- Converting the game to a Progressive Web App (PWA) that can be added to a phone's home screen

If development continued, these would be the next things to build.

## Differences from the original proposal

- Cookie gives tasks with a progress bar rather than only suggesting a location to visit.
- Krannert Center replaced the Illini Union as one of the four locations.
- Screens moved from separate per-person pages to one router with shared UI parts and shared data files.

## Team

| Person | Main contributions |
| --- | --- |
| Audrey | Hand-drawn art, campus map, task tracker, Krannert Center|
| Stuti | Green Street screens, location store, router |
| Jpia | Snapshots and camera, integration plan |
| Monica | Start screen, loading transition, ISR Dining Hall, game state module |
