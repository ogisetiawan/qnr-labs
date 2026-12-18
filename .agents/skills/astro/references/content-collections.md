# Astro Content Collections Reference

Use this with `specs/specs.md` section 7 and section 9. Do not copy blog, services, or testimonial examples into this site.

## Setup

Content collections live in `src/content/`. Each subfolder is a collection.

The config file is `src/content.config.ts`, not `src/content/config.ts`. Every collection needs a `loader`.

```
src/
├── content.config.ts
├── content/
│   └── work/
│       └── account-switcher.md
└── pages/
    └── work/
        └── [slug].astro
```

If `src/content.config.ts` is missing and project data still lives in `src/data/labs.ts`, report that mismatch. Follow section 9 of `specs/specs.md` when the current request asks for collection work.

## Schema

Import Zod from `astro/zod`. Do not add a `zod` package. Do not add `@astrojs/mdx` for the MVP.

Fields come from `specs/specs.md`. The constitution also names `license` and `repository`. Keep unresolved values as labeled **[TBD]** placeholders. Do not invent them.

```typescript
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    category: z.enum(['extension', 'web-app', 'tool', 'client', 'ai-agent']),
    status: z.enum(['released', 'in-progress']),
    links: z.array(
      z.object({
        label: z.string(),
        url: z.string(),
      }),
    ),
    highlights: z.array(z.string()),
    date: z.string(),
    featured: z.boolean(),
    license: z.string().optional(),
    repository: z.string().optional(),
  }),
});

export const collections = { work };
```

`description` is the Markdown body. Render it with `render()`, not as a guessed frontmatter field.

`date`, install URLs, license, repository, and feature bullets stay **[TBD]** until the owner supplies them. A schema may store the placeholder string. It must not store a guessed date or URL.

## Creating content

One Markdown file per project. Adding a project must not require a layout edit.

```markdown
---
title: "Account Switcher"
slug: "account-switcher"
summary: "[TBD — ask owner; do not invent features]"
category: "extension"
status: "released"
links: []
highlights:
  - "100+ installs"
date: "[TBD]"
featured: true
license: "[TBD]"
repository: "[TBD]"
---

[TBD]
```

Use only facts the spec states. The only Account Switcher install metric in the spec is 100+ installs. Do not invent a store URL, screenshot, or personal-problem story.

## Querying content

```typescript
import { getCollection, getEntry, render } from 'astro:content';

const projects = await getCollection('work');
const featured = projects.filter((entry) => entry.data.featured);

const entry = await getEntry('work', 'account-switcher');
if (entry) {
  const { Content } = await render(entry);
}
```

Use `entry.id` for the collection id. Use the spec `slug` field for the public URL segment when the spec requires it.

## Dynamic routes

Project detail page: `src/pages/work/[slug].astro`.

```astro
---
import { getCollection, render } from 'astro:content';
import BaseLayout from '@layouts/BaseLayout.astro';

export async function getStaticPaths() {
  const projects = await getCollection('work');
  return projects.map((entry) => ({
    params: { slug: entry.data.slug },
    props: { entry },
  }));
}

const { entry } = Astro.props;
const { Content } = await render(entry);
---

<BaseLayout title={entry.data.title} description={entry.data.summary}>
  <h1>{entry.data.title}</h1>
  <Content />
</BaseLayout>
```

Match existing layout and import patterns in the repo. Do not add JSON-LD, LocalBusiness markup, or a services route from generic Astro examples.

## Checklist mismatch

Section 9 of `specs/specs.md` requires `src/content.config.ts`. The task checklist still says `src/content/config.ts`. Follow section 9 and report the mismatch.
