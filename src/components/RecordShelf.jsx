'use client';

import { useEffect, useRef, useState } from 'react';
import curatedReleases from '../data/releases.json';
import { siApple, siSpotify, siSoundcloud } from 'simple-icons';
import { site } from '../data/site.js';
import { applyCatalogPolicy } from '../../worker/catalog-policy.mjs';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const title = record => record.displayTitle || record.title.split(' feat. ')[0];
const credits = record => record.displayCredit || (record.artists ? record.artists.join(' · ') : `${record.artist}${record.title.includes(' feat. ') ? ` feat. ${record.title.split(' feat. ')[1]}` : ''}`);
const time = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const isLiftYourHands = record => record.title.trim().toLowerCase() === 'lift your hands' &&
  /\bkaysin\b/i.test((record.artists || [record.artist || '']).join(' ')) &&
  /\b3beat\b/i.test((record.artists || [record.artist || '']).join(' '));

function PlayIcon({ playing }) {
  return <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">{playing ? <path d="M6 4v12M14 4v12" fill="none" stroke="currentColor" strokeWidth="3" /> : <path d="m6 3 11 7-11 7Z" fill="currentColor" />}</svg>;
}

function ReleaseLinks({ record }) {
  return <>
    {record.spotify && <a href={record.spotify} {...external} aria-label={`Listen to ${record.title} on Spotify`} title="Spotify"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siSpotify.path} /></svg></a>}
    {record.url && <a href={record.url} {...external} aria-label={`Listen to ${record.title} on Apple Music`} title="Apple Music"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siApple.path} /></svg></a>}
  </>;
}

export default function RecordShelf() {
  const audio = useRef(null);
  const generation = useRef(0);
  const selected = useRef(null);
  const [releases, setReleases] = useState(curatedReleases);
  const [index, setIndex] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const current = index === null ? null : releases[index];

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/spotify/releases', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Catalog unavailable'); return response.json(); })
      .then(data => {
        if (!Array.isArray(data.releases)) return;
        const seen = new Set();
        const live = applyCatalogPolicy(data.releases).filter(record => {
          if (!record.id || seen.has(record.id) || !record.title || !record.art || !record.spotify || !record.date || !Array.isArray(record.artists) || !record.artists.length) return false;
          seen.add(record.id);
          return true;
        }).sort((a, b) => b.date.localeCompare(a.date));
        // Never swap the record underneath an active curated preview.
        if (live.length && selected.current === null) setReleases(live);
      }).catch(() => { /* Keep the curated shelf when offline or unavailable. */ });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const pause = () => {
      generation.current += 1;
      audio.current?.pause();
      setPlaying(false);
      setLoading(false);
    };
    const pauseForOtherAudio = event => {
      if (event.detail?.source === 'record-shelf') return;
      pause();
    };
    const hidden = () => {
      if (document.hidden) pause();
    };
    document.addEventListener('visibilitychange', hidden);
    window.addEventListener('kaysin:video-open', pause);
    window.addEventListener('kaysin:audio-play', pauseForOtherAudio);
    return () => {
      generation.current += 1;
      audio.current?.pause();
      document.removeEventListener('visibilitychange', hidden);
      window.removeEventListener('kaysin:video-open', pause);
      window.removeEventListener('kaysin:audio-play', pauseForOtherAudio);
    };
  }, []);

  async function choose(next) {
    const player = audio.current;
    if (!player || !releases[next]?.preview) return;
    const request = ++generation.current;
    if (selected.current === next && (!player.paused || loading)) {
      player.pause();
      setPlaying(false);
      setLoading(false);
      return;
    }
    if (selected.current !== next) {
      player.pause();
      selected.current = next;
      setIndex(next);
      setPosition(0);
      setDuration(0);
      player.src = releases[next].preview;
      player.load();
    } else if (player.ended) player.currentTime = 0;
    setError('');
    setLoading(true);
    window.dispatchEvent(new CustomEvent('kaysin:audio-play', { detail: { source: 'record-shelf' } }));
    try {
      await player.play();
      if (request !== generation.current) return;
      setPlaying(true);
      setLoading(false);
    } catch (failure) {
      if (request !== generation.current) return;
      setPlaying(false);
      setLoading(false);
      if (failure.name !== 'AbortError') setError('Preview unavailable. Listen to the release on Apple Music instead.');
    }
  }

  function dismiss() {
    generation.current += 1;
    audio.current?.pause();
    selected.current = null;
    setIndex(null);
    setPlaying(false);
    setLoading(false);
    setError('');
  }

  return <>
    <audio ref={audio} preload="none"
      onPlaying={() => { setPlaying(true); setLoading(false); }}
      onPause={event => { if (event.currentTarget.paused) { setPlaying(false); setLoading(false); } }}
      onWaiting={() => setLoading(true)}
      onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}
      onLoadedMetadata={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
      onEnded={() => { setPlaying(false); setLoading(false); }}
      onError={() => { setPlaying(false); setLoading(false); setError('Preview unavailable. Listen to the release on Apple Music instead.'); }}
    />
    <section className="records releases-feature" id="music" aria-labelledby="records-heading">
      <div className="records-top page-gutter"><h2 id="records-heading">Latest releases</h2></div>
      <div className="releases-layout page-gutter">
        <img className="releases-cover" src={releases[0].art} width="800" height="800" alt={`${releases[0].title} cover artwork`} loading="lazy" decoding="async" />
        <div className="releases-content">
          <div className="releases-primary">
            <h3>{title(releases[0])}</h3>
            <p className="releases-credit">{credits(releases[0])}</p>
            <div className="releases-platforms">
              <ReleaseLinks record={releases[0]} />
              <a href={isLiftYourHands(releases[0]) ? 'https://soundcloud.com/kaysin/lift-your-hands' : site.soundcloud} {...external} aria-label={isLiftYourHands(releases[0]) ? 'Listen to Lift Your Hands on SoundCloud' : 'Visit Kaysin on SoundCloud'} title={isLiftYourHands(releases[0]) ? 'Lift Your Hands on SoundCloud' : 'Kaysin on SoundCloud'}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={siSoundcloud.path} /></svg></a>
            </div>
            <div className="releases-actions">
              {releases[0].preview && <button type="button" className="releases-preview" onClick={() => choose(0)} aria-label={`${index === 0 && loading ? 'Cancel preview' : index === 0 && playing ? 'Pause preview' : 'Play preview'} of ${releases[0].title}`}><PlayIcon playing={index === 0 && playing} /><span>{index === 0 && loading ? 'Cancel preview' : index === 0 && playing ? 'Pause preview' : 'Play preview'}</span></button>}
              <a className="releases-all" href="/music/">All releases <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
            </div>
          </div>
          <div className="releases-next">
            {releases.slice(1, 3).map((record, offset) => <article className="releases-small" key={record.title}>
              <img src={record.art} width="160" height="160" alt={`${record.title} cover artwork`} loading="lazy" decoding="async" />
              <div><h3>{title(record)}</h3><p>{credits(record)}</p><div className="releases-platforms"><ReleaseLinks record={record} />{record.preview && <button type="button" className="releases-small-preview" onClick={() => choose(offset + 1)} aria-label={`${index === offset + 1 && loading ? 'Cancel preview' : index === offset + 1 && playing ? 'Pause preview' : 'Play preview'} of ${record.title}`}><PlayIcon playing={index === offset + 1 && (playing || loading)} /></button>}</div></div>
            </article>)}
          </div>
        </div>
      </div>
    </section>
    {current && <aside className="audio-dock" aria-label="Audio preview player">
      <img src={current.art} width="56" height="56" alt="" />
      <button className="dock-play" onClick={() => choose(index)} aria-label={loading ? 'Cancel loading preview' : playing ? 'Pause preview' : 'Play preview'}><PlayIcon playing={playing} /></button>
      <div className="dock-title"><strong>{current.previewTitle || title(current)}</strong><span>{loading ? 'Loading preview…' : error ? 'Preview unavailable' : 'Preview via Apple Music'}</span></div>
      <input type="range" aria-label="Audio preview position" min="0" max={duration || 1} step="0.1" value={Math.min(position, duration || 1)} disabled={!duration} onChange={event => { if (audio.current && duration) { audio.current.currentTime = Number(event.target.value); setPosition(Number(event.target.value)); } }} />
      <span className="dock-time">{time(position)}{duration > 0 && ` / ${time(duration)}`}</span>
      <a href={current.url} {...external} aria-label={`Listen to ${current.title} on Apple Music`}>Full track</a>
      <button className="dock-close" onClick={dismiss} aria-label="Stop preview and close player">×</button>
      {error && <p className="audio-error" role="status">{error}</p>}
    </aside>}
  </>;
}
