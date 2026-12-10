// Local-only catalog discovery. This script never modifies the curated site data.
import { site } from '../src/data/site.js';

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
if (!clientId || !clientSecret) {
  console.error('Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET. Add them to .env.local before running the catalog command.');
  process.exit(1);
}

const artistMatch = /^https:\/\/open\.spotify\.com\/artist\/([A-Za-z0-9]{22})\/?$/.exec(site.spotify);
if (!artistMatch) {
  console.error('The configured Spotify artist URL is invalid.');
  process.exit(1);
}

async function request(url, options = {}, stage = 'API') {
  const response = await fetch(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!response.ok) {
    const retryAfter = response.status === 429 ? response.headers.get('retry-after') : null;
    throw new Error(`Spotify ${stage} request failed (HTTP ${response.status})${retryAfter && /^\d+$/.test(retryAfter) ? `; retry after ${retryAfter} seconds` : ''}.`);
  }
  return response.json();
}

try {
  const auth = await request('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  }, 'token');
  if (typeof auth.access_token !== 'string' || !auth.access_token) throw new Error('Spotify returned no access token.');

  const releases = [];
  let offset = 0;
  for (;;) {
    const url = new URL(`https://api.spotify.com/v1/artists/${artistMatch[1]}/albums`);
    url.search = new URLSearchParams({ market: 'US', limit: '10', offset: String(offset) }).toString();
    const page = await request(url, { headers: { Authorization: `Bearer ${auth.access_token}` } });
    if (!Array.isArray(page.items) || (page.next && page.items.length === 0)) throw new Error('Spotify returned an invalid catalog page.');
    for (const album of page.items) {
      releases.push({
        title: album.name,
        artists: album.artists?.map(artist => artist.name) ?? [],
        date: album.release_date,
        datePrecision: album.release_date_precision,
        spotify: album.external_urls?.spotify,
      });
    }
    if (!page.next) break;
    offset += page.items.length;
    if (offset > 1000) throw new Error('Catalog exceeds the pagination safety limit.');
  }
  console.log(JSON.stringify({ market: 'US', releases }, null, 2));
} catch (error) {
  // Do not print response bodies, request objects, tokens, or credentials.
  console.error(error instanceof Error && /^Spotify |^Catalog /.test(error.message) ? error.message : 'Spotify request failed or timed out.');
  process.exitCode = 1;
}
