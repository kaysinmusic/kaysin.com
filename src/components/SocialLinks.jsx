import { siInstagram, siSpotify, siSoundcloud, siYoutube, siThreads, siX } from 'simple-icons';
import { site } from '../data/site.js';

const socials = [
  ['Instagram', site.instagram, siInstagram],
  ['Spotify', site.spotify, siSpotify],
  ['SoundCloud', site.soundcloud, siSoundcloud],
  ['YouTube', site.youtube, siYoutube],
  ['Threads', site.threads, siThreads],
  ['X (Twitter)', site.twitter, siX],
];

export default function SocialLinks() {
  return <nav className="social-links" aria-label="Social and music platforms">
    {socials.map(([name, href, icon]) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={icon.path} /></svg>
    </a>)}
  </nav>;
}
