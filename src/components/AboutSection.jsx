import { about, pressKit } from '../data/about.js';

const external = { target: '_blank', rel: 'noreferrer' };

export default function AboutSection() {
  return <section className="about-section about-section-v5 page-gutter" id="about" aria-labelledby="about-heading">
    <div className="about-heading">
      <h2 id="about-heading">About Kaysin</h2>
    </div>
    <div className="about-copy">
      {about.map((paragraph, i) => <p key={paragraph} className={i === 0 ? 'about-intro' : undefined}>{paragraph}</p>)}
      <a className="press-link" href={pressKit} {...external}>Press kit</a>
    </div>
    <figure className="about-photo">
      <img src="/images/hoobe.webp" width="1035" height="1035" alt="Kaysin in a black racing jacket" loading="lazy" decoding="async" />
    </figure>
  </section>;
}
