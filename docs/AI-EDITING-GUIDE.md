# Kaysin website: AI editing guide

A technical guide for an AI coding assistant working in the Kaysin website repository. For nontechnical editing requests, start with [Kaysin Website Editing Guide](Kaysin-Website-Editing-Guide.md). The visual identity and downloadable brand files are at [kaysin.com/guidelines/](https://kaysin.com/guidelines/).

## Ground rules

- Make the requested change only. Review the relevant files and existing behavior before editing.
- Work in Git. Check the current branch and working tree, preserve unrelated changes, and review the diff.
- GitHub is connected to Cloudflare. A push or merge may deploy the public site. Do not publish without explicit approval and a confirmed target.
- Never request, print, commit, or paste secrets, `.env` files, API keys, or Cloudflare credentials into an AI chat. Spotify credentials are server-side secrets, never `PUBLIC_` variables.
- Do not invent releases, track URLs, event dates, quotes, artist credits, or endorsements. Obtain exact information from the owner or a trustworthy source.
- Preview the affected change at relevant sizes, run the project build when appropriate, and report exactly what was verified. A successful build does not prove a deployment is live.

## Stack and commands

The site uses Astro 7 with React islands. The build emits static assets into `dist/`. The Cloudflare Worker in `worker/spotify.mjs` handles `/api/spotify/releases` and serves the asset binding. The public site is `https://kaysin.com/`.

With Node.js 22.23.4 or newer and npm:

```sh
npm ci
npm run dev
npm run build
```

The local dev server runs at `http://127.0.0.1:4300/`. Do not edit generated `dist/`, `.astro/`, or `node_modules/`. The repository has no `npm run deploy` script or production Wrangler configuration. Deployment is connected through GitHub and Cloudflare; verify branch, target, environment variables, Worker configuration and permissions before publishing. Never assume local preview settings match production.

## Where to edit

| Task | Source |
| --- | --- |
| Visible biography and press kit | `src/data/about.js` |
| Booking, management, socials, navigation, Bandsintown, playlist | `src/data/site.js` |
| Homepage featured release and fallback records | `src/data/releases.json` |
| Homepage and section order | `src/pages/index.astro` |
| Music page | `src/pages/music.astro` |
| 404 page | `src/pages/404.astro` |
| Hero video, wordmark and intro | `src/components/ArtistHero.jsx`, `src/hero-menu.css` |
| Navigation and menu | `src/components/Navigation.jsx`, `src/hero-menu.css` |
| Release shelf and audio | `src/components/RecordShelf.jsx` |
| Shows and fallback link | `src/components/TourDates.astro` |
| Newsletter | `src/components/Newsletter.jsx`, `Footer.jsx` and their CSS modules |
| Global styles | `src/globals.css`, `src/hybrid.css`, `src/interactions.css` |
| Media and fonts | `public/images/`, `public/videos/`, `public/fonts/` |
| Brand guidelines | `public/guidelines/` |
| Spotify catalog and release policy | `worker/spotify.mjs`, `worker/catalog-policy.mjs`, fallback JSON files in `worker/` |
| Metadata and sitemap | `src/layouts/SiteLayout.astro`, `src/pages/sitemap.xml.js`, `astro.config.mjs`, `public/robots.txt` |

The visible About section uses `src/data/about.js`, not the older bio values in `src/data/site.js`. Follow component imports when in doubt.

## Preserve the experience

- Keep the full-bleed hero and existing video, poster and CTA styling unless explicitly asked to change them. The wordmark is six inline SVG paths: its 5.2-second entrance runs on homepage loads, with a Skip control, reduced-motion handling and a no-JavaScript fallback.
- Preserve the menu's keyboard and touch behavior and reduced-motion support. The menu button and large overlay links are separate elements; do not change one when asked about the other.
- Keep existing audio players coordinated, the newsletter behavior intact, and the Bandsintown fallback link available. Update show dates in Bandsintown rather than inventing them in code.
- The Music page and homepage use a Spotify catalog with a saved fallback and release-specific rules. Spotify can rate-limit requests; do not guess remixes or repeatedly retry when rate-limited. Verify changes against the exact release and track.
- `public/guidelines/brand.md` is the concise brand reference. Fonts, artwork and other resources are linked from the brand guidelines.

## Publishing and metadata

Before any authorized deployment, confirm the production branch and the actual Cloudflare build and Worker settings. The Spotify endpoint requires the appropriate asset binding and server-side environment configuration. Never add secrets to the repository. A static-only deployment does not by itself provide the Spotify Worker endpoint.

Review `PUBLIC_SITE_URL`, `PUBLIC_ALLOW_INDEXING`, canonical and Open Graph URLs, `public/robots.txt`, and sitemap together. The repository's default build settings may retain review-site restrictions; check the actual production configuration and output instead of assuming indexing is enabled. Verify the exact live hostname after deployment.

## Example request

> Update the second paragraph of the About section using the text below. Edit `src/data/about.js` only, preserve the press-kit link and layout, show the result in local preview and report what you checked. Do not push or deploy.
>
> [Approved replacement text]
