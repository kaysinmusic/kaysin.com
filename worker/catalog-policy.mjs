// Spotify track and Apple song identities verified against their public listings.
// Spotify: https://open.spotify.com/track/6P4Is4t0Y5ZL1gbNx5DmP5
// Apple: https://itunes.apple.com/lookup?id=1767420279&entity=song (track 1767420285)
const excluded = new Set(['294wjnnxK2YjgLWgJSNRdl', '1gpGuFbad4bnpD3ROLlFUO', '3u2j7xzE2AqIOhBA1ZOCgh', '7EfahICxLx7vSihfgczf1H', '1HIbGYreGsBcHIzCkayajD']);
const albumId = '0kgm9TInFyyWinuSMOqU57';
const trackId = '6P4Is4t0Y5ZL1gbNx5DmP5';
const remix = {
  id: trackId, title: 'Nothing On Me (Kaysin Remix)', artists: ['Mindchatter', 'Kaysin'],
  date: '2022-08-26', datePrecision: 'day', type: 'track', totalTracks: 1,
  art: 'https://i.scdn.co/image/ab67616d0000b2739b882fd7b05daa5f333a1610',
  spotify: `https://open.spotify.com/track/${trackId}`,
  url: 'https://music.apple.com/us/album/nothing-on-me-kaysin-remix/1767420279?i=1767420285&uo=4',
  preview: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/17/0f/3a170fa7-6bfc-4df3-e5b2-44879aa96070/mzaf_1546790202976026496.plus.aac.p.m4a',
};
// An album can contain several songs: only replace its link after the page has
// identified the specific remix, never on an unqualified album or another song.
const requestedRemixes = [
  { album: '7vGe40ZFlnIgSkiogwLW56', track: '5928nSrGKeYi9M6v3cGoga', title: 'The Way (John Summit & Kaysin Remix)' },
  { album: '0FPnHNht0DdoZJrOvCviDg', track: '7kLfX409UK58nWjiHGTGJz', title: 'Tell Dem (feat. Dread MC) [Kaysin Remix]' },
  { album: '2j24zy3POqvtnsVTqFhPgv', track: '1sUhnUv0zCh0pb26R2gOgf', title: 'Penetrate (Tough Love & Kaysin Remix)' },
  { album: '7zhubj8YZhlqKucNpimvRd', track: '36ip8S0iH2GJBcmeicIDVs', title: 'Do Your Dance (feat. Kaysin) [Kaysin Remix]' },
];
export function applyCatalogPolicy(releases) {
  const seen = new Set();
  // Prefer the identified album-derived card when both representations arrive:
  // it carries the page's existing verified preview and credits.
  const preferred = new Set(releases.flatMap(item => requestedRemixes
    .filter(entry => item?.id === entry.album && item.title === entry.title)
    .map(entry => entry.track)));
  return releases.flatMap(item => {
    if (!item || excluded.has(item.id)) return [];
    let record = item.id === albumId || item.id === trackId ? remix : item;
    const match = requestedRemixes.find(entry => record.id === entry.track ||
      (record.id === entry.album && record.title === entry.title));
    if (match) {
      if (seen.has(match.track) || (record.id === match.track && preferred.has(match.track))) return [];
      seen.add(match.track);
      record = { ...record, spotify: `https://open.spotify.com/track/${match.track}?autoplay_ok=1`, spotifyIsAlbum: false };
    }
    if (record.id === trackId && seen.has(trackId)) return [];
    if (record.id === trackId) seen.add(trackId);
    return [record];
  });
}
