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

Every push to `main` is type-checked and linted, then built and deployed to GitHub Pages via [`deploy.yml`](.github/workflows/deploy.yml). Pull requests run the same checks and a build, without deploying. Pages **Source** must be set to **GitHub Actions**. The site is served at the domain root, so `astro.config.mjs` sets `site` only, with no `base`.

## Adding content

The About page's text lives in [`src/content/about.md`](src/content/about.md). The greeting and contact line come from the env vars above.

Add a folder to `src/content/projects/` with an `index.md`, a cover image and any other images it uses. The folder name becomes the URL slug. Frontmatter is validated by [`src/content.config.ts`](src/content.config.ts).

```md
---
title: My Project
summary: One-line description shown in lists.
cover: ./my-project.svg
date: 2026-05-30
link: https://example.com # optional
repo: https://github.com/you/my-project # optional
---
```
