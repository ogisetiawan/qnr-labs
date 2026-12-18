# Astro Image Optimizations

## Content images

Use `<Image />` from `astro:assets` for content images. Optimize at build time.

Every content image has:

- `alt` text
- explicit `width`
- explicit `height`

```astro
---
import { Image } from 'astro:assets';
import cover from '../assets/work/placeholder.png';
---

<Image src={cover} alt="Neutral placeholder until screenshots exist" width={1200} height={675} />
```

Do not invent screenshots. If a screenshot is **[TBD]**, use a neutral placeholder block.

Images in `public/` are not processed the same way as images in `src/`. If a `public/` image is used with `<Image />`, `width` and `height` are required.

## Markdown

Markdown images may use `![alt](src)`. Keep `alt` text honest. Do not add stock photos to fill a **[TBD]** screenshot.

## SVG

Local `.svg` files can be imported as components when the current UI already uses that pattern. Do not change `public/brand/` unless the user asks.

## Layout shift

Set width and height so the page does not jump while images load. Do not add a client-side gallery or carousel unless a requirement needs an island.
