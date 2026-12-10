import { site } from '../src/data/site.js';
import curated from '../src/data/releases.json' with { type: 'json' };
import fallbackCatalog from './spotify-catalog-fallback.json' with { type: 'json' };
import applePreviews from './apple-previews.json' with { type: 'json' };
import { applyCatalogPolicy } from './catalog-policy.mjs';

const artistId = /^https:\/\/open\.spotify\.com\/artist\/([A-Za-z0-9]{22})\/?$/.exec(site.spotify)?.[1];
const freshSeconds = 900;
const retentionSeconds = 86400;

class UpstreamError extends Error {
  constructor(status, retryAfter) { super('Spotify unavailable'); this.status = status; this.retryAfter = retryAfter; }
}
// Only attach a curated track to a one-track Spotify release when the full
// title, date, and complete credited artist set agree, uniquely.
const key = value => value.trim().toLocaleLowerCase('en-US').replace(/\s+/g, ' ');
function curatedMatch(album) {
  if (album.total_tracks !== 1 || album.release_date_precision !== 'day' || !album.artists?.length) return null;
  const artists = album.artists.map(a => key(a.name)).sort().join('|');
  const matches = curated.filter(record => key(record.title) === key(album.name)
    && record.date === album.release_date
    && record.artist.split(/\s*\+\s*|\s*,\s*/).map(key).sort().join('|') === artists);
  return matches.length === 1 ? matches[0] : null;
}
async function spotifyJson(url, options) {
  const response = await fetch(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new UpstreamError(response.status, response.headers.get('retry-after'));
  return response.json();
}
async function catalog(env) {
  const auth = await spotifyJson('https://accounts.spotify.com/api/token', {
    method: 'POST', headers: { Authorization: `Basic ${btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`)}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials',
  });
  if (!auth.access_token || !artistId) throw new Error('Invalid catalog configuration');
  const releases = [];
  let offset = 0;
  for (;;) {
    const url = new URL(`https://api.spotify.com/v1/artists/${artistId}/albums`);
    url.search = new URLSearchParams({ market: 'US', limit: '10', offset: String(offset) }).toString();
    const page = await spotifyJson(url, { headers: { Authorization: `Bearer ${auth.access_token}` } });
    if (!Array.isArray(page.items) || (page.next && !page.items.length)) throw new Error('Invalid catalog page');
    for (const album of page.items) {
      const match = curatedMatch(album);
      releases.push({ id: album.id, title: album.name, artists: album.artists?.map(a => a.name) ?? [], date: album.release_date, datePrecision: album.release_date_precision, type: album.album_type, group: album.album_group, totalTracks: album.total_tracks, art: album.images?.[0]?.url ?? null, spotify: album.external_urls?.spotify ?? null, ...(match ? { preview: match.preview, url: match.url } : {}) });
    }
    if (!page.next) break;
    offset += page.items.length;
    if (offset > 1000) throw new Error('Catalog exceeds pagination limit');
  }
  return { market: 'US', fetchedAt: new Date().toISOString(), releases };
}
function publicResponse(body, stale = false, retryAfter) {
  const headers = { 'Cache-Control': stale ? 'no-store' : 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' };
  if (retryAfter) headers['Retry-After'] = String(retryAfter);
  // IDs are manually verified; do not infer new matches from similar titles.
  const releases = applyCatalogPolicy(body.releases.map(release => ({ ...release, ...(applePreviews[release.id] || {}) })));
  return Response.json({ ...body, releases, stale }, { headers });
}
function retrySeconds(value) {
  if (/^\d+$/.test(value || '')) return Math.max(1, Number(value));
  const date = Date.parse(value || '');
  return Number.isFinite(date) ? Math.max(1, Math.ceil((date - Date.now()) / 1000)) : 60;
}
function unavailable(cached, retryAfter, message = 'Spotify catalog is temporarily unavailable.') {
  if (cached || fallbackCatalog) return publicResponse(cached || fallbackCatalog, true, retryAfter);
  const headers = { 'Cache-Control': 'no-store' };
  if (retryAfter) headers['Retry-After'] = String(retryAfter);
  return Response.json({ error: message }, { status: 503, headers });
}
export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== '/api/spotify/releases') return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
    // The dev adapter injects its own cache. In production use the local edge cache;
    // it is not shared across Cloudflare data centers and can evict entries.
    const cache = ctx.catalogCache || globalThis.caches?.default;
    const key = new Request(new URL('/api/spotify/releases', request.url).toString());
    const cooldownKey = new Request(new URL('/api/spotify/releases?cooldown=1', request.url).toString());
    let cached = null;
    try {
      const response = await cache?.match(key);
      if (response) {
        const body = await response.json();
        if (Array.isArray(body.releases) && Number.isFinite(Date.parse(body.fetchedAt))) cached = body;
      }
    } catch { /* A broken cache must not block the endpoint. */ }
    // Default to offline presentation; explicitly opt in only after the Spotify
    // rate limit has ended. Never initiate a background refresh while offline.
    if (env.SPOTIFY_LIVE_ENABLED !== 'true') return unavailable(cached);
    if (cached && Date.now() - Date.parse(cached.fetchedAt) < freshSeconds * 1000) return publicResponse(cached);
    try {
      const response = await cache?.match(cooldownKey);
      const until = response ? Number((await response.json()).until) : 0;
      if (until > Date.now()) return unavailable(cached, Math.ceil((until - Date.now()) / 1000));
    } catch { /* Cache is best effort. */ }
    if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET) return unavailable(cached, undefined, 'Spotify catalog is not configured.');
    try {
      const body = await catalog(env);
      if (cache) await cache.put(key, Response.json(body, { headers: { 'Cache-Control': `public, max-age=${retentionSeconds}` } })).catch(() => {});
      return publicResponse(body);
    } catch (error) {
      const limited = error instanceof UpstreamError && error.status === 429;
      const seconds = limited ? retrySeconds(error.retryAfter) : undefined;
      console.error(JSON.stringify({ event: 'spotify_catalog_failed', status: error instanceof UpstreamError ? error.status : undefined, retryAfter: seconds, kind: error instanceof Error ? error.name : 'unknown' }));
      if (limited && cache) {
        const until = Date.now() + seconds * 1000;
        await cache.put(cooldownKey, Response.json({ until }, { headers: { 'Cache-Control': `public, max-age=${seconds}` } })).catch(() => {});
      }
      return unavailable(cached, seconds);
    }
  },
};
