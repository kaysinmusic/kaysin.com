import styles from './Footer.module.css';
import { site } from '../data/site.js';

const explore = [
  ['Music', '/music/'],
  ['Shows', '/#shows'],
  ['Listen', '/#live'],
  ['About', '/#about'],
];

const connect = [
  ['Instagram', site.instagram],
  ['Spotify', site.spotify],
  ['SoundCloud', site.soundcloud],
  ['YouTube', site.youtube],
  ['Threads', site.threads],
  ['X (Twitter)', site.twitter],
];

export default function Footer() {
  return <footer className={styles.footer} id="contact">
    <div className={styles.inner}>
      <div className={styles.masthead}>
        <a className={styles.brand} href="/#top" aria-label="Kaysin home">
          <img src="/images/wordmark-white.svg" width="666" height="102" alt="" />
        </a>
      </div>
      <div className={styles.content}>
        <div className={styles.links}>
          <nav className={`${styles.column} ${styles.explore}`} aria-label="Explore">
            <h2>Explore</h2>
            <ul>{explore.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
          </nav>
          <nav className={`${styles.column} ${styles.connect}`} aria-label="Connect">
            <h2>Connect</h2>
            <ul>{connect.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
          </nav>
          <div className={`${styles.column} ${styles.contact}`}>
            <h2>Contact</h2>
            <div className={styles.contactItem}><h3>Bookings</h3><a href={`mailto:${site.bookingEmail}`}>{site.bookingEmail}</a></div>
            <div className={styles.contactItem}><h3>Management</h3><a href={`mailto:${site.managementEmail}`}>{site.managementEmail.toLowerCase()}</a></div>
          </div>
        </div>
        <div className={styles.newsletter}>
          <h2 id="footer-newsletter-heading">Stay in the loop</h2>
          <p>New music and show updates, straight to your inbox.</p>
          <form className={styles.form} action="https://kaysin.us19.list-manage.com/subscribe/post?u=8a8f15c931d1fff5870c17288&amp;id=41d87ff818&amp;f_id=00c684e4f0" method="post" target="_blank" aria-labelledby="footer-newsletter-heading">
            <label className="sr-only" htmlFor="footer-newsletter-email">Email address <span>(required)</span></label>
            <div className={styles.field}>
              <input id="footer-newsletter-email" name="EMAIL" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="Your email address" required />
              <button type="submit">Subscribe <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            </div>

          </form>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomIdentity}>
          <div className={styles.location}>
            <img className={styles.palm} src="/images/palmtree-variant.svg" alt="" aria-hidden="true" />
            <span>{site.location}</span>
          </div>
        </div>
        <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Back to top <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
      </div>
    </div>
  </footer>;
}
