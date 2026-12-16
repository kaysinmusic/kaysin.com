# Kaysin website: AI editing guide

A technical guide for an AI coding assistant working in the Kaysin website repository. For nontechnical editing requests, start with [Kaysin Website Editing Guide](Kaysin-Website-Editing-Guide.md). The visual identity and downloadable brand files are at [kaysin.com/guidelines/](https://kaysin.com/guidelines/).

## Ground rules

- Make the requested change only. Review the relevant files and existing behavior before editing.
- Work in Git. Check the current branch and working tree, preserve unrelated changes, and review the diff.
- GitHub is connected to Cloudflare. A push or merge may deploy the public site. Do not publish without explicit approval and a confirmed target.
- Never request, print, commit, or paste secrets, `.env` files, API keys, or Cloudflare credentials into an AI chat. Spotify credentials are server-side secrets, never `PUBLIC_` variables.
- Do not invent releases, track URLs, event dates, quotes, artist credits, or endorsements. Obtain exact information from the owner or a trustworthy source.
- Do not install Node.js, npm, dependencies or local development tools, run a local server, or require a local build for routine edits. The intended workflow is an edit in the existing checkout, GitHub push, then Cloudflare build and deployment.
- Review the exact diff with the owner before pushing unless they explicitly authorize publishing. Be honest that source review is not a rendered preview. Check the actual live result after deployment where possible and report what remains unverified.

## Existing checkout and publishing workflow

The site uses Astro 7 with React islands. The build emits static assets into `dist/`. The Cloudflare Worker in `worker/spotify.mjs` handles `/api/spotify/releases` and serves the asset binding. The public site is `https://kaysin.com/`.

Use the existing website folder on the owner's laptop, not a new clone. Check Git status and fetch the remote before making changes. Preserve unrelated work, do not overwrite local changes, and stop if the checkout is out of date or there is a conflict you cannot safely resolve. Edit only the requested files; show the owner the diff in plain language.

After explicit approval to publish, commit only the approved files and push to GitHub `main`. A push to `main` triggers the Cloudflare production build and deployment, so it is not a preview. Check the GitHub Workers Builds result and then the affected page on `https://kaysin.com/`. Report pending or failed builds and any live checks you could not perform; do not claim that a push alone proves deployment succeeded. If push access is missing or the push is rejected, stop and explain. Do not force-push.

No local Node.js, npm, dependency installation, development server, or local build is required for routine content updates. Do not edit generated `dist/`, `.astro/`, or `node_modules/`. For visual or interactive changes that cannot be judged from source, explain the lack of a pre-publish preview and recommend maintainer help rather than claiming the design was checked. No credentials should be pasted into chat.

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

- Keep the full-bleed hero and existing video, poster and CTA styling unless explicitly asked to change them. The wordmark is six inline SVG paths: its 4.2-second entrance runs on homepage loads, with a Skip control, reduced-motion handling and a no-JavaScript fallback. The hero video is held on its opening frame while the wordmark draws, then plays from the start as the entrance reveals it, so the opening pull-back shot stays in view.
- Preserve the menu's keyboard and touch behavior and reduced-motion support. The menu button and large overlay links are separate elements; do not change one when asked about the other.
- Keep existing audio players coordinated, the newsletter behavior intact, and the Bandsintown fallback link available. Update show dates in Bandsintown rather than inventing them in code.
- The Music page and homepage use a Spotify catalog with a saved fallback and release-specific rules. Spotify can rate-limit requests; do not guess remixes or repeatedly retry when rate-limited. Verify changes against the exact release and track.
- `public/guidelines/brand.md` is the concise brand reference. Fonts, artwork and other resources are linked from the brand guidelines.

## Publishing and metadata

The production workflow builds and deploys changes pushed to `main`. Routine edits do not require changing Cloudflare, Worker, DNS, or deployment configuration. The Spotify endpoint requires its existing Worker and server-side settings; never add secrets to the repository.

Review `PUBLIC_SITE_URL`, `PUBLIC_ALLOW_INDEXING`, canonical and Open Graph URLs, `public/robots.txt`, and sitemap together. The repository's default build settings may retain review-site restrictions; check the actual production configuration and output instead of assuming indexing is enabled. Verify the exact live hostname after deployment.

## Example request

> Read both editing guides. Update the second paragraph of the About section using the text below. Edit `src/data/about.js` only, preserve the press-kit link and layout, and show me the changed text. Do not install Node.js or npm. Wait for my approval before pushing to GitHub `main`; after the push, check the Cloudflare build and the live page, and report what you could not verify.
>
> [Approved replacement text]
