# Show & Tell

A personal portfolio built with [Astro](https://astro.build): software projects, Raspberry Pi builds, automations and writing. Live at [marcbhopalsingh-software.dev](https://marcbhopalsingh-software.dev).

## Getting started

```sh
npm install
cp .env.example .env   # optional: site identity
npm run dev            # localhost:4321
```

Other scripts: `build`, `preview`, `check` (type-check), `lint`.

## Configuration

Site identity comes from env vars (`.env` locally, repo **Variables** in CI). Unset values fall back to the defaults in [`astro.config.mjs`](astro.config.mjs).

`SITE_AUTHOR` · `SITE_DESCRIPTION` · `SITE_EMAIL` · `SITE_GITHUB` · `SITE_LINKEDIN`

## Deployment

Every push to `main` builds and deploys to GitHub Pages via [`deploy.yml`](.github/workflows/deploy.yml). Pages **Source** must be set to **GitHub Actions**. The site is served at the domain root, so `astro.config.mjs` sets `site` only, with no `base`.

## Adding content

Drop a Markdown file into `src/content/projects/` or `src/content/blog/`. The file name becomes the URL slug. Frontmatter is validated by [`src/content.config.ts`](src/content.config.ts).

```md
---
# project
title: My Project
summary: One-line description shown on cards.
category: software # software | pi | automation
tags: ["TypeScript"]
date: 2026-05-30
featured: true # optional
link: https://example.com # optional
repo: https://github.com/you/my-project # optional
---
```

```md
---
# blog post
title: My Post
description: Shown in the post list and meta tags.
date: 2026-05-30
tags: ["Notes"]
draft: false # optional
---
```
