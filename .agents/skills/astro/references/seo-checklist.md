# SEO Checklist

Follow `specs/specs.md` section 9. Do not add SEO packages, JSON-LD types, hreflang, or marketing copy the spec does not ask for.

## Head component

This site already has `src/components/SEOHead.astro`, used from `src/layouts/BaseLayout.astro`. Reuse it. Do not create a second head component unless the current request asks.

Each page sets:

- unique `<title>`
- meta description
- Open Graph tags
- canonical URL on `https://qnr.my.id`

`site` in `astro.config.mjs` is `https://qnr.my.id`.

## Per-page checklist

- Title is unique and comes from approved copy or a labeled **[TBD]**.
- Meta description is unique and honest. Do not invent a value proposition.
- Canonical URL uses `Astro.site`.
- One `h1` that matches the page topic.
- Heading levels stay in order.
- Content images have `alt`, `width`, and `height`.
- Internal links use real routes that exist.

Do not add keyword-stuffed titles, minimum word counts, LocalBusiness schema, SearchAction, FAQ rich results, or a multi-language switcher. The MVP has no multi-language switcher.

## Sitemap

`@astrojs/sitemap` writes `sitemap-index.xml` during `pnpm build`. The package is already installed. Do not run `npx astro add sitemap`.

## robots.txt

Keep `public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://qnr.my.id/sitemap-index.xml
```

## Trailing slashes

Do not change `trailingSlash` in `astro.config.mjs` unless the current request asks. Match the slash style already used by existing routes.

## Structured data

The spec quality targets do not require JSON-LD. Do not add Organization, LocalBusiness, Service, or BlogPosting markup unless a later spec asks for it. Do not invent an address, phone number, price, or team.
