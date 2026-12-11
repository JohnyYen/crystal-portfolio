# crystal-portfolio

Portfolio of Johny A. Pedraza Romero ("Crystal Archive"), built with Astro
and deployed on Vercel.

The visual direction (Final Fantasy-inspired, original) is still in design:
see `prototypes/`. This repository currently holds the project setup and the
GitHub archive integration; the UI is a placeholder page.

## Requirements

- Node 22+ (developed on Node 26)
- npm

## Commands

| Command           | Action                                     |
| ----------------- | ------------------------------------------ |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the static site into `dist/`          |
| `npm run preview` | Preview the built site                     |
| `npm run check`   | Type-check `.astro` and `.ts` files         |

## Environment variables

Create a `.env` file at the project root (never commit it):

| Variable       | Required | Purpose                                                                 |
| -------------- | -------- | ----------------------------------------------------------------------- |
| `GITHUB_USER`  | yes      | GitHub account whose repositories feed the archive (`JohnyYen`).        |
| `GITHUB_TOPIC` | yes      | Only repositories carrying this GitHub topic are shown (`portfolio`).   |
| `GITHUB_TOKEN` | no       | Fine-grained PAT with public-read access. Raises the API limit (60/h anonymous). |

On Vercel, set the same variables under Project → Settings → Environment
Variables (Production and Preview). `GITHUB_TOKEN` should be marked as a
secret.

## Deployment (Vercel)

- Framework preset: Astro (auto-detected). Build `npm run build`, output `dist`.
- `vercel.json` adds clean URLs and basic security/cache headers.
- CLI: `vercel login` once, then `vercel` for a preview or
  `vercel --prod` for production. Or connect the GitHub repo from the Vercel
  dashboard for automatic deploys on every push to `main`.

## How the archive works

`src/lib/github.ts` runs at build time: it lists the user's public repos
(paginated), keeps non-fork, non-archived ones whose topics include
`GITHUB_TOPIC`, and normalizes them. If GitHub is unreachable or rate-limited,
it falls back to `src/data/fallback.json` and the page reports the fallback
honestly. The site is fully static: no token ever reaches the browser.

To feature a repository, add the topic on GitHub:
repository → About (gear) → Topics → `portfolio`.

## Structure

```
astro.config.mjs        static output
vercel.json             Vercel headers / clean URLs
src/
  pages/index.astro     placeholder page (UI pending)
  lib/github.ts         GitHub archive integration
  lib/types.ts          domain types
  data/fallback.json    local archive when GitHub fails
  env.d.ts              Astro client types
prototypes/             UI prototypes under review
```
