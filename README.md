# Kaysin website

Astro static site with React islands for Kaysin. The review site at `kaysin-8.siftion.com` is intentionally `noindex, nofollow`.

## Run and deploy

For routine client edits, use the existing repository with an AI coding assistant and follow the [Website Editing Guide](docs/Kaysin-Website-Editing-Guide.md). No local Node.js, npm, dependency installation, or preview server is needed: approved changes are pushed to GitHub and Cloudflare builds and deploys them.

Developers who need a local environment can use Node.js 22.23.4 or newer, then `npm ci`, `npm run dev` (http://127.0.0.1:4300), or `npm run build` (output: `dist/`). This is optional and not part of the client's routine editing workflow.

GitHub is connected to the Cloudflare deployment workflow. Confirm the branch and deployment target before pushing or merging, as a push may publish changes. To retain the live Spotify catalog, the Worker must use `worker/spotify.mjs` as its entry point, bind `dist/` as `ASSETS`, and route `/api/*` through the Worker first. Verify the actual Cloudflare settings before changing them.

Client guides: [Website Editing Guide](docs/Kaysin-Website-Editing-Guide.md), [AI Editing Guide](docs/AI-EDITING-GUIDE.md), and the [Brand Guidelines](https://kaysin.com/guidelines/).

## SEO and production cutover

Local builds default to `https://kaysin-8.siftion.com`, with `noindex, nofollow` and `public/robots.txt` disallowing all crawlers. For the public build, set `PUBLIC_SITE_URL=https://kaysin.com` to update canonical, Open Graph and sitemap URLs together. To enable search indexing at launch, set `PUBLIC_ALLOW_INDEXING=true` and replace the review robots policy with one that allows crawling and advertises `https://kaysin.com/sitemap.xml`. The review host and the 404 page stay noindex. Confirm the public metadata, robots policy and actual HTTP 404 status after cutover.

## Spotify catalog

`worker/spotify.mjs` serves `/api/spotify/releases`. With `SPOTIFY_LIVE_ENABLED=true` and the required server-side credentials, it fetches Spotify on request, caches the result and falls back to the saved catalog on errors or rate limits. The cache is per edge location, not a scheduled global refresh. With the flag disabled or credentials unavailable, the endpoint serves the saved catalog as stale. The Music page applies client-approved exclusions and track mappings; do not infer new matches from similar names.

To inspect the catalog locally, configure the ignored `.env.local` with `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` and run `npm run spotify:catalog`. Never prefix these values with `PUBLIC_` or commit credentials. Production needs its own explicitly configured secret bindings and live flag; the local `.env.local` is not a production runtime. Spotify development access and rate limits apply. The local Astro dev server also has a Worker-backed middleware; see `astro.config.mjs`.

## Where to edit

- `src/data/site.js`: navigation, social URLs, booking contacts, Bandsintown identity, artist bio and playlist.
- `src/data/releases.json`: music shelf records, artwork paths, preview audio and destination URLs. Keep existing fields and order; the first record is featured.
- `src/pages/index.astro`: page section order and Live section copy. `src/pages/404.astro` owns the 404 route.
- `src/components/ArtistHero.jsx`: full-bleed hero and video control. `Navigation.jsx` owns the mobile menu. These are interactive React islands hydrated by Astro.
- `src/components/RecordShelf.jsx`: music carousel and player. `LiveSet.jsx`: video player. `TourDates.astro`: Bandsintown widget and supported customization parameters. `AboutSection.jsx`, `Footer.jsx`, and `SocialLinks.jsx` are reusable components.
- `src/globals.css`, `src/hybrid.css`, and `src/interactions.css`: site styles. Component-scoped CSS modules sit next to their components.
- `public/images`, `public/videos`, `public/fonts`: media served as-is. Preserve filenames or update references when replacing assets.
- `astro.config.mjs`: site URL and framework integrations. `worker/spotify.mjs`: Spotify catalog and Worker entry point.

The existing GSAP/Lenis scroll behavior, mobile menu, audio-player coordination, reduced-motion behavior, and Bandsintown widget are intentional. Preserve them unless requested otherwise. The widget is third-party; test its rendered state and fallback link, and do not invent tour dates.