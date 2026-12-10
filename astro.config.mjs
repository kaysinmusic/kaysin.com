import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { loadEnv } from 'vite';
import spotifyWorker from './worker/spotify.mjs';
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

// Preserve in-process state if Vite reloads its config. Only the transformed
// public catalog and rate-limit deadline go to disk, never credentials or tokens.
const devState = globalThis.__kaysinSpotifyDev ||= { entries: new Map(), pending: null };
const catalogFile = fileURLToPath(new URL('./.wrangler/spotify-catalog.json', import.meta.url));
const cooldownFile = fileURLToPath(new URL('./.wrangler/spotify-cooldown.json', import.meta.url));
const devCache = {
  async match(request) {
    const isCooldown = new URL(request.url).searchParams.has('cooldown');
    const entry = isCooldown ? 'cooldown' : 'catalog';
    let value = devState.entries.get(entry);
    if (!value) {
      try {
        const body = JSON.parse(await readFile(isCooldown ? cooldownFile : catalogFile, 'utf8'));
        const valid = isCooldown
          ? Number.isFinite(body.until) && body.until > Date.now()
          : body.market === 'US' && Array.isArray(body.releases) && Number.isFinite(Date.parse(body.fetchedAt));
        if (valid) {
          value = JSON.stringify(body);
          devState.entries.set(entry, value);
        }
      } catch { /* No previous catalog/cooldown, or invalid file. */ }
    }
    return value ? new Response(value, { headers: { 'Content-Type': 'application/json' } }) : undefined;
  },
  async put(request, response) {
    const isCooldown = new URL(request.url).searchParams.has('cooldown');
    const value = await response.text();
    devState.entries.set(isCooldown ? 'cooldown' : 'catalog', value);
    try {
      await mkdir(join(fileURLToPath(new URL('.', import.meta.url)), '.wrangler'), { recursive: true });
      const file = isCooldown ? cooldownFile : catalogFile;
      await writeFile(`${file}.tmp`, value, { mode: 0o600 });
      await rename(`${file}.tmp`, file);
    } catch { /* In-memory caching still works if persistence is unavailable. */ }
  },
};

// Astro's development server is not a Worker; adapt the same handler locally.
// Vite loads only server-side SPOTIFY_ values, never PUBLIC_ browser variables.
function spotifyDev() {
  return {
    name: 'spotify-catalog-dev',
    enforce: 'post',
    configureServer(server) {
      const handle = async (req, res, next) => {
        if (new URL(req.url, 'http://localhost').pathname !== '/api/spotify/releases') return next();
        try {
          const run = async () => {
            // Re-read .env.local on a new request. Values explicitly exported in
            // the server process still take precedence and require a restart.
            const env = loadEnv('development', process.cwd(), 'SPOTIFY_');
            const request = new Request('http://localhost/api/spotify/releases', { method: req.method });
            const response = await spotifyWorker.fetch(request, env, { catalogCache: devCache });
            return { status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() };
          };
          let result;
          if (req.method === 'GET') {
            if (!devState.pending) {
              devState.pending = run().finally(() => { devState.pending = null; });
            }
            result = await devState.pending;
          } else result = await run();
          res.writeHead(result.status, result.headers);
          res.end(result.body);
        } catch {
          res.writeHead(503, { 'content-type': 'application/json', 'cache-control': 'no-store' });
          res.end(JSON.stringify({ error: 'Spotify catalog is temporarily unavailable.' }));
        }
      };
      // Astro 7 prepends its trailing-slash handler in a post hook. Install
      // after that hook so the exact Worker endpoint is reached first.
      return () => server.middlewares.stack.unshift({ route: '', handle });
    },
  };
}
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// One origin for Astro.site, canonicals, social metadata, and sitemap.
const publicEnv = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'PUBLIC_');
const siteUrl = process.env.PUBLIC_SITE_URL || publicEnv.PUBLIC_SITE_URL || 'https://kaysin-8.siftion.com';
const origin = new URL(siteUrl);
if (!['http:', 'https:'].includes(origin.protocol) || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password) throw new Error('PUBLIC_SITE_URL must be an HTTP(S) origin without a path');

export default defineConfig({
  site: origin.origin,
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  vite: {
    plugins: [spotifyDev()],
    server: {
      fs: {
        // The local node_modules may be a junction to a shared dependency tree.
        allow: [fileURLToPath(new URL('.', import.meta.url)), realpathSync(fileURLToPath(new URL('./node_modules', import.meta.url)))],
      },
    },
  },
});
