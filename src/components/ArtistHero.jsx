'use client';

import { useEffect, useRef, useState } from 'react';
import releases from '../data/releases.json';
import Navigation from './Navigation';
import { isPlainPrimaryClick, scrollToAnchor } from '../anchor-navigation.js';


const external = { target: '_blank', rel: 'noreferrer' };
const track = releases[0];
const title = record => record.displayTitle || record.title.split(' feat. ')[0];
const clock = seconds => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

// Keep in step with --intro-d and the 30% intro-media fade in src/hero-menu.css.
// The hero clip waits on its opening frame while the wordmark draws, then plays
// from the start as its layer fades in so the opening pull-back shot is seen.
const INTRO_MS = 4200;
const INTRO_VIDEO_START_MS = Math.round(INTRO_MS * 0.3);

function PlayIcon({ playing }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path fill="currentColor" d="M7 5h4v14H7zM14 5h4v14h-4z" /> : <path fill="currentColor" d="m8 5 11 7-11 7Z" />}</svg>;
}

export default function ArtistHero() {
  const audio = useRef(null);
  const hero = useRef(null);
  const video = useRef(null);
  const [intro, setIntro] = useState(false);
  const releaseTimer = useRef(null);
  const [pressedAnchor, setPressedAnchor] = useState(null);
  const generation = useRef(0);
  const source = useRef('');

  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const playing = phase === 'playing';
  const action = phase === 'loading' ? 'Loading preview' : playing ? 'Pause preview' : 'Play preview';

  useEffect(() => {

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const node = hero.current;
    const root = document.documentElement;
    if (!node || !motionAllowed || root.dataset.kaysinIntro !== 'play' || window.scrollY > 80) return;
    // Lift distance is measured so the wordmark starts vertically centred at any viewport height.
    const box = node.querySelector('.hero-logo')?.getBoundingClientRect();
    if (box) node.style.setProperty('--intro-lift', `${Math.max(0, (window.innerHeight - box.height) / 2 - box.top)}px`);
    // Hold the clip on its opening frame; it must not pull back behind the intro.
    const clip = video.current;
    if (clip) {
      clip.pause();
      try { clip.currentTime = 0; } catch { /* metadata has not arrived yet */ }
    }
    const frame = requestAnimationFrame(() => node.classList.add('is-intro'));
    const timer = window.setTimeout(() => setIntro(false), INTRO_MS + 200);

    setIntro(true);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(timer); node.classList.remove('is-intro'); };
  }, [motionAllowed]);

  useEffect(() => {
    if (!intro) return;
    const clip = video.current;
    if (!clip) return;
    const timer = window.setTimeout(() => { clip.play().catch(() => {}); }, INTRO_VIDEO_START_MS);
    return () => window.clearTimeout(timer);
  }, [intro]);

  function skipIntro() {
    hero.current?.classList.add('is-skipped');
    setIntro(false);
    const clip = video.current;
    if (clip?.paused) clip.play().catch(() => {});
  }

  useEffect(() => {
    const cancel = () => { window.clearTimeout(releaseTimer.current); setPressedAnchor(null); };
    document.addEventListener('click', cancel, true);
    window.addEventListener('popstate', cancel);
    return () => {
      window.clearTimeout(releaseTimer.current);
      document.removeEventListener('click', cancel, true);
      window.removeEventListener('popstate', cancel);
    };
  }, []);

  function openHeroAnchor(event, href) {
    if (!isPlainPrimaryClick(event) || !document.querySelector(href) || !window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    event.stopPropagation();
    window.clearTimeout(releaseTimer.current);
    setPressedAnchor(href);
    releaseTimer.current = window.setTimeout(() => {
      window.history.pushState(null, '', href);
      scrollToAnchor(href);
      setPressedAnchor(null);
    }, 420);
  }

  useEffect(() => {
    const pause = () => {
      generation.current += 1;
      audio.current?.pause();
      setPhase(previous => previous === 'idle' ? 'idle' : 'paused');
    };
    const pauseForOtherAudio = event => {
      if (event.detail?.source === 'artist-hero') return;
      pause();
    };
    const hidden = () => { if (document.hidden) pause(); };
    window.addEventListener('kaysin:video-open', pause);
    window.addEventListener('kaysin:audio-play', pauseForOtherAudio);
    document.addEventListener('visibilitychange', hidden);
    return () => {
      generation.current += 1;
      audio.current?.pause();
      window.removeEventListener('kaysin:video-open', pause);
      window.removeEventListener('kaysin:audio-play', pauseForOtherAudio);
      document.removeEventListener('visibilitychange', hidden);
    };
  }, []);


  async function toggle() {
    const node = audio.current;
    if (!node) return;
    if (phase === 'playing' || phase === 'loading') {
      generation.current += 1;
      node.pause();
      setPhase('paused');
      return;
    }

    const attempt = ++generation.current;
    setError('');
    if (source.current !== track.preview) {
      node.pause();
      source.current = track.preview;
      node.src = source.current;
      setTime(0);
      setDuration(0);
      node.load();
    }
    window.dispatchEvent(new CustomEvent('kaysin:audio-play', { detail: { source: 'artist-hero' } }));
    setPhase('loading');
    try {
      await node.play();
      if (attempt === generation.current) setPhase('playing');
    } catch (failure) {
      if (attempt !== generation.current || failure.name === 'AbortError') return;
      setPhase('error');
      setError('The preview could not be loaded. Open the full release on Apple Music.');
    }
  }

  function closePlayer() {
    generation.current += 1;
    audio.current?.pause();
    setError('');
    setPhase('idle');
  }

  return <>
    <audio
      ref={audio}
      preload="none"
      onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
      onLoadedMetadata={event => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
      onEnded={() => setPhase('paused')}
      onPause={() => setPhase(previous => previous === 'idle' ? 'idle' : 'paused')}
      onWaiting={() => setPhase(previous => previous === 'idle' ? 'idle' : 'loading')}
      onError={() => { if (source.current) { setPhase('error'); setError('Preview unavailable. Open the full release on Apple Music.'); } }}
      onPlaying={() => setPhase('playing')}
    />
    <section ref={hero} className="night-hero hero-layout-full" aria-label="Kaysin">
      <Navigation />
      {intro && <button type="button" className="hero-skip" onClick={skipIntro}>Skip intro</button>}
      <div className="hero-content page-gutter">
        <h1><span className="hero-logo">
          <svg viewBox="108.8671875 107.56561279296875 782.265625 124.7142333984375" role="img" aria-label="Kaysin" focusable="false">
            <path className="hero-glyph hero-glyph-0" pathLength="1" d="M 172.984375 109.742188 L 211.757812 109.742188 C 205.855469 122.796875 199.957031 135.851562 194.054688 148.90625 C 213.617188 136.28125 232.878906 123.269531 251.828125 109.742188 L 296.351562 109.742188 C 274.320312 126.570312 251.742188 142.558594 228.683594 157.945312 C 239.78125 182.886719 252.839844 206.480469 267.636719 229.414062 L 210.898438 229.414062 C 202.796875 213.925781 195.488281 198.253906 188.941406 182.050781 C 183.484375 185.53125 180.726562 187.269531 175.140625 190.753906 C 169.316406 203.640625 163.488281 216.527344 157.664062 229.414062 L 108.867188 229.414062 C 130.242188 189.523438 151.613281 149.632812 172.984375 109.742188 " />
            <path className="hero-glyph hero-glyph-1" pathLength="1" d="M 310.472656 187.738281 L 342.558594 187.738281 C 340.4375 179.972656 338.453125 172.148438 336.621094 164.304688 C 335.296875 158.449219 333.699219 148.90625 333.699219 148.90625 L 333.296875 148.90625 C 333.296875 148.90625 328.582031 158.449219 325.007812 164.304688 C 320.269531 172.183594 315.425781 179.996094 310.472656 187.738281 M 321.582031 109.742188 L 361.101562 109.742188 C 373.078125 151.074219 388.703125 190.71875 407.5 229.414062 L 355.664062 229.414062 C 353.183594 222.386719 351.992188 218.871094 349.707031 211.839844 L 294.90625 211.839844 C 290.167969 218.871094 287.75 222.386719 282.816406 229.414062 L 234.246094 229.414062 C 265.828125 191.292969 295.152344 151.613281 321.582031 109.742188 " />
            <path className="hero-glyph hero-glyph-2" pathLength="1" d="M 428.355469 187.75 C 412.269531 162.722656 397.824219 137.023438 385.195312 110.085938 L 427.308594 110.085938 C 431.738281 119.066406 436.386719 127.9375 441.242188 136.699219 C 446.285156 145.734375 450.910156 155.945312 450.910156 155.945312 L 451.316406 155.945312 C 451.316406 155.945312 455.867188 145.734375 460.667969 136.699219 C 465.285156 127.933594 469.695312 119.0625 473.878906 110.085938 L 515.066406 110.085938 L 476.660156 188.816406 L 476.660156 229.414062 L 428.355469 229.414062 Z M 428.355469 187.75 " />
            <path className="hero-glyph hero-glyph-3" pathLength="1" d="M 507.042969 191.253906 L 557.59375 191.253906 C 562.214844 202.886719 577.558594 205.261719 589.203125 205.3125 C 595.585938 205.339844 610.625 203.261719 608.574219 195.4375 C 606.046875 185.816406 583.074219 184.367188 573.5 182.71875 C 551.160156 178.867188 510.792969 171.816406 508.246094 145.390625 C 505.542969 117.339844 539.269531 107.660156 563.535156 107.566406 C 590.949219 107.460938 623.828125 117.847656 633.675781 144.054688 L 589.019531 144.054688 C 585.34375 136.128906 575.636719 133.207031 567.023438 133.339844 C 557.476562 133.488281 550.878906 137.363281 552.121094 141.710938 C 554.949219 151.605469 582.394531 152.566406 591.410156 154.097656 C 617.046875 158.445312 648.664062 166.972656 658.117188 192.257812 C 670.75 226.039062 617.730469 231.953125 594.433594 232.261719 C 565.265625 232.648438 510.925781 227.097656 507.042969 191.253906 " />
            <path className="hero-glyph hero-glyph-4" pathLength="1" d="M 634.492188 109.742188 L 673.269531 109.742188 C 690.703125 149.632812 708.140625 189.523438 725.574219 229.414062 L 676.773438 229.414062 C 662.679688 189.523438 648.585938 149.632812 634.492188 109.742188 " />
            <path className="hero-glyph hero-glyph-5" pathLength="1" d="M 684.308594 109.742188 L 723.085938 109.742188 C 751.242188 133.144531 780.1875 155.480469 809.792969 177.027344 L 810.214844 177.027344 C 795.765625 154.597656 781.316406 132.171875 766.863281 109.742188 L 804.335938 109.742188 C 833.269531 149.632812 862.199219 189.523438 891.132812 229.414062 L 840.703125 229.414062 C 810 207.679688 779.917969 185.167969 750.574219 161.628906 L 750.160156 161.628906 C 762.519531 184.222656 774.878906 206.820312 787.234375 229.414062 L 740.070312 229.414062 C 721.484375 189.523438 702.894531 149.632812 684.308594 109.742188 " />
          </svg>
        </span></h1>
        <p className="hero-subtitle">Los Angeles-based DJ and producer.<br />A&amp;R for Repopulate Mars, South of Saturn,<br className="hero-copy-break" /> and North of Neptune.</p>
        <div className="hero-photo">
          <div className="hero-media" style={{ position: 'absolute', inset: 0 }}>
          <img src="/videos/abq-client-v2-poster.jpg" alt="" width="1920" height="1080" fetchPriority="high" />
          {motionAllowed && !videoFailed && <video ref={video} src="/videos/abq-client-v2-hero.mp4" poster="/videos/abq-client-v2-poster.jpg" autoPlay muted loop playsInline aria-hidden="true" onError={() => setVideoFailed(true)} />}
        </div>
          </div>
        <div className="hero-cta"><div className="hero-actions"><a className={`release-trigger tour-trigger${pressedAnchor === '#shows' ? ' is-pressed' : ''}`} href="#shows" onClick={event => openHeroAnchor(event, '#shows')}><span>Upcoming Shows</span><span className="release-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span></a><a className={`release-trigger${pressedAnchor === '#music' ? ' is-pressed' : ''}`} href="#music" onClick={event => openHeroAnchor(event, '#music')}><span>Latest releases</span><span className="release-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span></a></div></div>
      </div>
    </section>
    {phase !== 'idle' && <aside className="audio-player" aria-label="Preview controls">
      <button onClick={toggle} aria-label={playing ? 'Pause preview' : 'Resume preview'}><PlayIcon playing={playing} /></button>
      <div className="player-track"><strong>{title(track)}</strong><span>{phase === 'loading' ? 'Loading preview' : track.artist}</span></div>
      <input type="range" aria-label="Preview position" min="0" max={duration || 1} step="0.1" value={Math.min(time, duration || 1)} disabled={!duration} onChange={event => { if (audio.current && duration) { audio.current.currentTime = Number(event.target.value); setTime(Number(event.target.value)); } }} />
      <span className="player-clock">{clock(time)}{duration ? ` / ${clock(duration)}` : ''}</span>
      <a href={track.url} {...external} aria-label={`Listen to ${track.title} on Apple Music`}>Full release</a>
      <button className="player-close" aria-label="Stop preview and close controls" onClick={closePlayer}>×</button>
      {error && <p role="status">{error}</p>}
    </aside>}
  </>;
}
