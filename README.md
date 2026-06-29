# growler

A nice **terminal weather app** — OpenTUI (React) + TanStack Query, in a Bun + TypeScript monorepo.

Powered by the free [Open-Meteo](https://open-meteo.com) API (no API key required).

```
growler/
├─ apps/
│  └─ tui/            # @growler/tui — the OpenTUI React terminal app
└─ packages/
   └─ common/         # @growler/common — shared types, API client, formatting, weather icons
```

## Quick start

```bash
bun install
bun run dev          # launches the TUI (run this in a real terminal / TTY)
```

## Keys

| Key     | Action                                       |
| ------- | -------------------------------------------- |
| `/`     | Search for a city                            |
| `Enter` | Submit search / confirm pick                 |
| `↑ ↓`   | Move through location matches                |
| `Tab`   | Switch trend metric (Heat → Rain → Snow)     |
| `↑ ↓`   | Scroll the dashboard (in view mode)          |
| `f`     | Save / unsave the current city as a favorite |
| `1`–`9` | Jump to a saved favorite                     |
| `u`     | Toggle °C / °F (defaults to °F)              |
| `r`     | Refresh forecast now                         |
| `Esc`   | Leave search / picker                        |
| `q`     | Quit (`Ctrl+C` also works)                   |

Favorites persist to `~/.config/growler/favorites.json`.

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `bun run dev`       | Start the TUI app                         |
| `bun run typecheck` | Type-check every workspace package        |
| `bun run clean`     | Remove all `node_modules`                 |

## How it fits together

- **`@growler/common`** is framework-agnostic: the Open-Meteo client, domain types,
  WMO weather-code mapping, ASCII weather icons, and formatting helpers. No React, no OpenTUI.
- **`@growler/tui`** owns presentation: it wraps the app in a `QueryClientProvider`, exposes
  `useGeocode` / `useForecast` hooks over the common client, and renders OpenTUI components.

This keeps networking/formatting reusable and testable in isolation from the UI.
