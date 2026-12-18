---
name: astro
description: Skill for building static sites with the Astro web framework. Helps create Astro components and pages, set up content collections, optimize images, configure SEO, and keep output static. Use when the user needs to work with Astro, mentions .astro files, asks about static site generation (SSG), islands architecture, content collections, or a static Astro project.
license: MIT
compatibility: Astro with static output (output 'static'). This repo uses Astro 7, TypeScript strict, pnpm, and .astro components only.
metadata:
  author: Ian Callaghan
  version: '1.0.0'
  adapted_for: qnr-labs
source: https://github.com/ianshk/astro-skills
---

# Astro Skill

Reference for building this static Astro site (`output: 'static'`). Covers architecture, content collections, SEO, and image optimization.

**Consult [docs.astro.build](https://docs.astro.build) and [llms.txt](https://docs.astro.build/llms.txt) for latest APIs when needed.**

This skill applies only where it does not contradict the current request, `specs/specs.md`, `src/styles/global.css`, `specs/design.md`, and `AGENTS.md`.

---

## References

Read these files for detailed patterns:

| Reference | What it covers |
|---|---|
| [`content-collections.md`](./references/content-collections.md) | `src/content.config.ts`, `glob` loader, `astro/zod`, `getStaticPaths`, `render()` |
| [`image-optimizations.md`](./references/image-optimizations.md) | `Image` from `astro:assets`, `alt`, width, height |
| [`seo-checklist.md`](./references/seo-checklist.md) | `SEOHead`, per-page tags, sitemap, `public/robots.txt` |

---

## Project commands

Use pnpm. Do not use `npx` for Astro.

| Action | Command |
|---|---|
| Development | `pnpm dev` |
| Build | `pnpm build` |
| Preview | `pnpm preview` |
| Typecheck | `pnpm exec astro check` |

Run one of these only when the current message explicitly asks. The owner validates the result. Do not check for a running server, call localhost, take screenshots, or open a browser.

---

## Architecture Rules

### 1. Astro-first

- `.astro` files for presentational UI. Ship no client JavaScript unless a requirement needs an island.
- Do not add React, Vue, Svelte, `@astrojs/react`, `@astrojs/mdx`, or a component library for the MVP.

### 2. Static output

- Keep `output: 'static'` (the default). All pages are prerendered.
- Do not switch to `output: 'server'`.
- Do not install `@astrojs/vercel` until a route must render on demand. A later on-demand route stays in this repo: add that adapter and set `export const prerender = false` on that route only.

### 3. Islands only when required

Add an island only when a requirement needs browser state. Keep the island small. Surrounding markup stays in `.astro`.

### 4. Styling and fonts

- Tailwind CSS v4 through `@tailwindcss/vite`. Do not install `@astrojs/tailwind`.
- Use CSS variables from `src/styles/global.css`. Do not hard-code alternate brand colors.
- Do not add Fontsource or another typeface. UI text uses `--font-inter`. The Family font file is **[TBD]**; do not substitute another face.

### 5. Dependencies

Allowed packages beyond the Astro scaffold: `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`. Do not add a package the spec table does not list unless a new spec requirement cannot be met. Say why first.

---

## Key Patterns

### Layout and head

Use `src/layouts/BaseLayout.astro`. SEO tags come from `src/components/SEOHead.astro`. See [`seo-checklist.md`](./references/seo-checklist.md).

`site` in `astro.config.mjs` is `https://qnr.my.id`.

### Sitemap

`@astrojs/sitemap` is already installed and writes `sitemap-index.xml` during `pnpm build`. Do not run `astro add sitemap`.

### robots.txt

Keep `public/robots.txt`. It must point at `https://qnr.my.id/sitemap-index.xml`. Do not replace it with `src/pages/robots.txt.ts` unless the spec changes.

### Image optimization

Use `<Image />` from `astro:assets` for content images. Every content image has `alt` text and explicit `width` and `height`. See [`image-optimizations.md`](./references/image-optimizations.md).

### Content collections

- Config lives at `src/content.config.ts`, not `src/content/config.ts`. If a checklist still says `src/content/config.ts`, follow section 9 of `specs/specs.md` and report the mismatch.
- Import `z` from `astro/zod`. Do not add a separate `zod` package.
- One Markdown file per project in `src/content/work/`.
- Project pages use `getStaticPaths` and `render()` from `astro:content`.
- Adding a project is one content file, not a layout edit.

If the repo still stores projects in `src/data/labs.ts` and `src/content.config.ts` is missing, follow `specs/specs.md` for new collection work and report the mismatch. Do not invent a second content system.

See [`content-collections.md`](./references/content-collections.md).

### Honest content

Anything marked **[TBD]** stays a labeled placeholder. Do not guess release dates, URLs, licenses, repositories, personal-problem stories, or feature bullets. Do not invent metrics, testimonials, clients, or a team.

### Config changes

Do not change `astro.config.mjs`, `package.json` `engines`, or `.nvmrc` without a clear request. Do not set `trailingSlash` unless the current request asks.

### Pagination

Do not add paginated listing routes unless the current request and spec ask for them. Do not add infinite scroll or a client-side pager.
