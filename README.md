# termcast-demo

A feature-rich demo app showcasing [termcast](https://github.com/remorses/termcast) — Raycast for the terminal.

## Install

```bash
brew install spqw/tap/termcast-demo
```

Or download from [GitHub Releases](https://github.com/spqw/termcast-demo/releases).

## What's inside

9 interactive demos showcasing termcast's capabilities:

**Data Visualization**
- **System Monitor** — CPU, memory, network & disk I/O graphs (braille characters, area/filled/multi-series charts)
- **Stock Dashboard** — Multi-series price & SMA charts with searchable list + detail panel
- **Budget Tracker** — Bar charts with color-coded segments, savings goals, investment portfolios
- **Weather Station** — Side-by-side temperature/humidity graphs with Row layout

**Interactive Components**
- **Project Manager** — Searchable lists with sections, status badges, progress bars & detail panels
- **Contact Form** — Text fields, passwords, dropdowns, checkboxes, date pickers, text areas
- **Todo App** — Full CRUD with persistent SQLite-backed LocalStorage

**Content Display**
- **Markdown Viewer** — Rich markdown rendering: tables, code blocks, blockquotes, lists
- **Color Palette** — All termcast colors and icons in one searchable list

## Develop

```bash
bun install
termcast dev
```

## Build

```bash
bun run node_modules/termcast/src/cli.tsx compile -o ./termcast-demo
```

## License

MIT
