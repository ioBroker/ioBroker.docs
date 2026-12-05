# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ioBroker documentation website and CMS serving https://www.iobroker.net. Combines a Node.js/Express backend (`engine-2/`) with a React SPA frontend (`engine-2/front-end/`). Processes multilingual markdown documentation (de, en, ru, zh-cn) from `docs/` into a searchable website.

**Note:** The README references an older `engine/` directory with Gulp. Active development uses `engine-2/` with a custom task-based pipeline.

**Requires node.js >= 22.19** - the build pipeline (`engine-2/tasks.mts` and `engine-2/build-lib/*.mts`) is run directly as TypeScript, node strips the types on the fly.

## Commands

All commands run from `engine-2/` unless noted otherwise.

### Build Pipeline (Documentation Processing)

```bash
npm run buildDocs          # Full 10-step pipeline (clean, blog, adapters, sync, FAQ, docs, copy, build)
npm run 0.clean            # Remove generated language dirs from frontend
npm run 2.downloadAdapters # Download adapter READMEs from GitHub, delete the docs of adapters the repository no longer lists
npm run 5.syncDocs         # Translate docs with a language model on an OpenAI compatible server ("openai": {url, key, model, reasoningEffort} in /api-key.json, or OPENAI_BASE_URL, OPENAI_API_KEY, TRANSLATION_MODEL, TRANSLATION_REASONING_EFFORT)
npm run translationMemory  # Rebuild the translation memory (engine-2/translation-memory/) from the existing translations - sends nothing
npm run 8.copyFiles        # Copy processed markdown to front-end/public/<lang>/
npm run 10.build           # Build frontend only (npm install + vite build in front-end/)
npm run 11.snapshots       # Draw the pages for crawlers in headless Chrome (site must run on :5001), then pack them into engine-2/prerender-snapshots.zip
npm run snapshotsZip       # Only pack the existing snapshots into prerender-snapshots.zip - the one file to copy to the server
npm run build:gui          # Alias for step 10 only
```

### Backend

```bash
npm run build:backend      # tsc -p tsconfig.build.json
npm start                  # node main (serves on port 5001)
```

### Frontend (from `engine-2/front-end/`)

```bash
npm run dev                # Vite dev server on :5173 (proxies /api/iobroker to www.iobroker.net)
npm run build              # tsc + vite build -> build/
npm run lint               # eslint -c eslint.config.mjs
npm run lint:fix           # eslint --fix
```

### Utilities

```bash
npm run i18n=>flat         # Convert i18n JSON to flat text for translation
npm run flat=>i18n         # Convert flat text back to i18n JSON
npm run translate          # Translate UI strings
npm run syncDocsTest       # Test doc sync without applying
npm run downloadAdapterTest # Test adapter download
```

## Architecture

### Build helpers (`engine-2/build-lib/`)

ESM TypeScript modules, shared by the pipeline steps. `types.mts` holds the common types (`MarkdownHeader`, `MarkdownPart`, `RepoAdapter`, `AdapterContent`, ...):
- `consts.mts` - paths, languages, adapter types and translated boilerplate texts
- `utils.mts` - markdown header/body handling, image and badge replacement, file helpers
- `translation.mts` - the translation engines (a language model over `/v1/chat/completions` by default, Google with `TRANSLATION_ENGINE=google`) and the older line-based markdown splitting
- `markdownTranslate.mts` - the current document translation: keeps the markdown tree, sends only the words, checks the shape of the result
- `translationMemory.mts` - the per-paragraph translation memory: only paragraphs that were never translated go to the engine. Its files are a gitignored cache, rebuilt from the documents for free when missing
- `documentation.mts` - content.md processing, document translation and copying into the front-end
- `adapters.mts` - repository download, README preparation and adapters.json
- `blog.mts`, `faq.mts` - blog posts and FAQ
- `snapshots.mts` - step 11: the pages drawn by the app for crawlers (`prerender-snapshots/`) and their package `prerender-snapshots.zip`. Only one run at a time (`prerender-snapshots.lock`); Chrome starts only when a page has to be drawn, so a run without changes is just HEAD requests; started directly (`node build-lib/snapshots.mts --base=... --tabs=...`) it is what the server runs by itself
- `zip.mts` - a zip writer on node's zlib, no dependency
- `words.mts` - legacy words.js <=> i18n conversion, currently unused
- `tools.mts` - `isObject` / `isArray`

Each module can also be started directly (`node build-lib/<name>.mts`) for debugging.

### Backend (`engine-2/src/`)

Express server (TypeScript) with:
- `main.ts` - Entry point, loads `config.json`, initializes search
- `lib/web.ts` - Routes, CORS, rate limiting (express-brute), static file serving from `front-end/build/`
- `lib/search.ts` - MiniSearch full-text indexing of markdown files. API: `GET /search?ln=<lang>&q=<query>`
- `lib/snapshotRunner.ts` - with `prerender.autoSnapshots` in config.json the server draws the snapshots for crawlers itself: a minute after its start and every `autoSnapshotsHours` (24), only the changed pages, as a child process (`build-lib/snapshots.mts`) at the lowest priority with `autoSnapshotsTabs` (2) tabs. Draws from `snapshotBase`, else `http://localhost:<port>`, or `prerender.origin` when `secure`
- `lib/utils.ts` - YAML frontmatter extraction, title parsing

### Frontend (`engine-2/front-end/src/`)

React 19 + Vite + Material-UI v7 + TypeScript SPA:
- Hash-based routing via react-router-dom v7
- `pages/` - HomePage, DocsPage, AdaptersPage, InstallationPage, etc.
- `components/` - Header, Footer, MarkdownView, DocsMenu, DocsTableOfContents
- `api/` - HTTP clients for backend
- `i18n/` - UI translation JSON files
- `theme/` - MUI theme with dark mode support
- Markdown rendering via react-markdown + rehype-raw + remark-gfm
- Charts via echarts-for-react, API state via TanStack React Query

### Build Pipeline (`engine-2/tasks.mts`)

The core orchestrator. It and its helpers in `engine-2/build-lib/` are ESM TypeScript files, executed directly by node (`node tasks.mts --<flag>`) - no compile step. The `.mts` extension is required so node runs them as ESM without a "type": "module" in package.json, which would break the compiled CommonJS backend in `build/`. Relative imports therefore carry the `.mts` extension (`allowImportingTsExtensions` in tsconfig.json). 10-step pipeline driven by CLI flags (`--0.clean`, `--1.blog`, etc.):
1. Clean generated dirs
2. Process blog posts from `/blog/`
3. Download adapter READMEs from GitHub
4. Fetch jsonConfig docs
5. Fetch vis.cordova docs
6. Sync/translate docs across languages (language model on an OpenAI compatible server, with the translation memory)
7. Process FAQ
8. Build navigation from `docs/content.md`
9. Copy files to `front-end/public/<lang>/`
10. Build frontend

### Documentation Sources

- `docs/<lang>/` - Markdown files with optional YAML frontmatter (`title`, `translatedFrom`, `editLink`, `hash`)
- `docs/content.md` - Navigation/menu structure definition
- `blog/` - Blog post markdown sources
- English (`en`) is the base language; others are translated from it

### Config

`engine-2/config.json` - Server port (5001), supported languages, static file paths, upload secret.

## Design

Anything visual follows `DESIGN.md` in this directory. It is the design system of the site,
written out: the surface ladder, the one accent colour, the two signature marks (`//` before a
section title, the `[ ]` bracket frame), the four-step reading scale, radii, spacing and the
component specs. `.impeccable/design.json` carries the same thing machine-readable, and
`PRODUCT.md` says what the site is for. Read `DESIGN.md` before building or changing a screen.

In code the values come from the theme, never from a literal:

- `engine-2/front-end/src/theme/theme.ts` holds them under `theme.custom.*` -
  `surfaces.{canvas,surface,raised,overlay}`, `textHeading/textMuted/textSubtle/textAccent`,
  `hairline/hairlineStrong`, `glow.{soft,strong}`, `radius.*`, `layout.*`, plus
  `theme.palette.primary/secondary` and `theme.spacing()`.
- Both themes are first class. A colour written as `#...` in a component is a defect: it does not
  turn with the theme. This is the single most common finding in reviews of this front-end.

Use what exists instead of rebuilding it: `CustomButton` (`components/Button`), `StyledButton`,
`SectionTitle`, `PageMeta` for the document head, `MarkdownView`, `Divider`, and the icons under
`components/icons`. Header and footer come from `app/AppContent.tsx`, not from a page.

## Code Style

- ESLint via `@iobroker/eslint-config` (shared ioBroker config)
- Prettier via `@iobroker/eslint-config` (included)
- TypeScript strict mode, ES2022 target
- Frontend output dir is `build/` (not default `dist/`)
