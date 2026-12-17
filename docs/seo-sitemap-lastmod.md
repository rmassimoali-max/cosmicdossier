# Sitemap modification dates

`npm run prebuild` regenerates `public/sitemap.xml` from the published content
registries and preserves the existing release gates for premium pages.

The URL-level dates in `scripts/sitemap-lastmod.json` were initialized from the
Git history of the corresponding article record, illustration, route, assessment
definition or published content registry. Shared-source dates are a source-history
estimate for programmatic pages, not an HTTP crawl date. This ledger keeps dates stable
even when a deployment uses a shallow clone or a shared template is changed.

When a page is substantially revised, update that URL's ledger entry to the
actual editorial date (YYYY-MM-DD). For articles with an explicit `dateModified`,
update both the article field and ledger so the visible date, Article JSON-LD
and sitemap agree. The article field takes precedence when generating the sitemap.
Do not replace all dates with the current build date. New URLs without an explicit
entry may use the most recent Git commit date of their page source; record the
date in the ledger before publishing to guarantee deterministic future builds.
If Git history is unavailable, the generator requires an explicit ledger entry.

The checked-in sitemap remains the ordinary (non-release-enabled) build; production
builds add eligible premium URLs according to the existing environment flags.

Validation:

- `node --test scripts/seo-indexing-cleanup.test.mjs` checks both release states and
  verifies dates, utility exclusions, and repeatable output.
- After a Vercel-preset build, `node scripts/seo-ssr-check.mjs` checks crawlable
  HTML, canonical links, educational sections, FAQ JSON-LD, dates, robots metadata,
  companion links, and the evolutionary release gate using the built request handler.
