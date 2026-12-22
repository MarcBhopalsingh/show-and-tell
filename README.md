# Show & Tell

A personal portfolio built with [Astro](https://astro.build). 

Live at [marcbhopalsingh-software.dev](https://marcbhopalsingh-software.dev).

## Getting started

```sh
npm install
cp .env.example .env   # optional: site identity
npm run dev            # localhost:4321
```

Other scripts: `build`, `preview`, `check` (type-check), `lint`.

## Configuration

Site identity comes from env vars (`.env` locally, `github-pages` environment variables in CI). Unset values fall back to the defaults in [`astro.config.mjs`](astro.config.mjs).

`SITE_AUTHOR` · `SITE_EMAIL` · `SITE_GITHUB` · `SITE_LINKEDIN`

## Deployment

Every push to `main` builds and deploys to GitHub Pages via [`deploy.yml`](.github/workflows/deploy.yml). Pages **Source** must be set to **GitHub Actions**. The site is served at the domain root, so `astro.config.mjs` sets `site` only, with no `base`.

## Adding content

The About page's text lives in [`src/content/about.md`](src/content/about.md). The greeting and contact line come from the env vars above.

Add a folder to `src/content/projects/` with an `index.md` and any images it uses. The folder name becomes the URL slug. Frontmatter is validated by [`src/content.config.ts`](src/content.config.ts).

```md
---
title: My Project
summary: One-line description shown in lists.
tags: ["TypeScript"]
date: 2026-05-30
featured: true # optional
link: https://example.com # optional
repo: https://github.com/you/my-project # optional
---
```
