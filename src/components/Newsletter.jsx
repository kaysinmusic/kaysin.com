import { useEffect, useRef, useState } from 'react';
import styles from './Newsletter.module.css';

const dismissalKey = 'kaysin-newsletter-dismissed';

export default function Newsletter() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const interacted = useRef(false);
  const trigger = useRef(null);
  const panel = useRef(null);
  const widget = useRef(null);
  const focusAfterOpen = useRef(false);
  const focusAfterClose = useRef(false);

  useEffect(() => {
    let eligible = false;
    let scrolled = window.scrollY > 150;
    let dismissed = false;
    try { dismissed = localStorage.getItem(dismissalKey) === '1'; } catch {}
    if (!dismissed) {
      try { dismissed = sessionStorage.getItem(dismissalKey) === '1'; } catch {}
    }
    let remaining = 60000;
    let startedAt = 0;
    let timer;
    const maybeOpen = () => {
      if (eligible && scrolled && !dismissed && !interacted.current && !document.hidden) {
        interacted.current = true;
        setOpen(true);
      }
    };
    const onScroll = () => { scrolled = window.scrollY > 150; setScrolled(scrolled); maybeOpen(); };
    const onVisibilityChange = () => {
      if (document.hidden) {
        if (timer !== undefined) {
          window.clearTimeout(timer);
          timer = undefined;
          remaining = Math.max(0, remaining - (performance.now() - startedAt));
        }
      } else if (!eligible) {
        startedAt = performance.now();
        timer = window.setTimeout(() => { timer = undefined; eligible = true; maybeOpen(); }, remaining);
      } else {
        maybeOpen();
      }
    };
    onScroll();
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  function close() {
    focusAfterClose.current = panel.current?.contains(document.activeElement);
    interacted.current = true;
    try { localStorage.setItem(dismissalKey, '1'); } catch {
      try { sessionStorage.setItem(dismissalKey, '1'); } catch {}
    }
    setOpen(false);
  }

  useEffect(() => {
    if (open && focusAfterOpen.current) {
      focusAfterOpen.current = false;
      // Wait for the browser to apply the removed inert state before moving focus.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (document.activeElement === trigger.current || document.activeElement === document.body) {
            panel.current?.querySelector('button')?.focus({ preventScroll: true });
          }
        });
      });
      return () => cancelAnimationFrame(frame);
    } else if (!open && focusAfterClose.current) {
      focusAfterClose.current = false;
      if (window.scrollY > 150) trigger.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => { if (event.key === 'Escape' && !document.querySelector('dialog:modal')) close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const viewport = window.visualViewport;
    const element = widget.current;
    if (!viewport || !element) return;
    // The layout viewport can extend below the visible viewport on narrow screens.
    const update = () => element.style.setProperty('--newsletter-viewport-bottom', `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      element.style.removeProperty('--newsletter-viewport-bottom');
    };
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    const element = widget.current;
    if (!open || !viewport || !element) return;
    let active = true;
    const updateViewport = () => {
      if (!active) return;
      const inputFocused = panel.current?.contains(document.activeElement) && document.activeElement?.matches('input, textarea');
      const obscured = window.innerHeight - viewport.height - viewport.offsetTop;
      // Ignore ordinary browser-chrome changes unless an input is being edited.
      if (inputFocused && document.documentElement.clientHeight - viewport.height - viewport.offsetTop > 100) {
        element.dataset.keyboard = 'true';
        element.style.setProperty('--newsletter-keyboard-bottom', `${Math.max(0, obscured) + 12}px`);
        element.style.setProperty('--newsletter-visible-height', `${Math.max(0, viewport.height - 24)}px`);
        const field = document.activeElement.getBoundingClientRect();
        const bounds = panel.current.getBoundingClientRect();
        if (field.bottom > bounds.bottom) panel.current.scrollTop += field.bottom - bounds.bottom + 12;
      } else {
        delete element.dataset.keyboard;
        element.style.removeProperty('--newsletter-keyboard-bottom');
        element.style.removeProperty('--newsletter-visible-height');
      }
    };
    viewport.addEventListener('resize', updateViewport);
    viewport.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);
    element.addEventListener('focusin', updateViewport);
    const onFocusOut = () => queueMicrotask(updateViewport);
    element.addEventListener('focusout', onFocusOut);
    updateViewport();
    return () => {
      active = false;
      viewport.removeEventListener('resize', updateViewport);
      viewport.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
      element.removeEventListener('focusin', updateViewport);
      element.removeEventListener('focusout', onFocusOut);
      delete element.dataset.keyboard;
      element.style.removeProperty('--newsletter-keyboard-bottom');
      element.style.removeProperty('--newsletter-visible-height');
    };
  }, [open]);

  return <div ref={widget} className={styles.widget} data-open={open} data-scrolled={scrolled}>
    <button ref={trigger} className={styles.trigger} type="button" aria-label="Newsletter" aria-expanded={open} aria-controls="newsletter-panel" tabIndex={open || !scrolled ? -1 : undefined} onClick={() => { interacted.current = true; focusAfterOpen.current = true; setOpen(true); }}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
      <span>Newsletter</span>
    </button>
    <div className={styles.surface} aria-hidden="true" />
    <section ref={panel} className={styles.panel} id="newsletter-panel" aria-label="Kaysin newsletter" inert={!open}>
      <button className={styles.close} type="button" aria-label="Close newsletter" onClick={close}><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></button>
      <div className={styles.eyebrow}>Kaysin newsletter</div>
      <h2>Stay in the loop</h2>
      <p>New music and show updates, straight to your inbox.</p>
      <form className={styles.field} action="https://kaysin.us19.list-manage.com/subscribe/post?u=8a8f15c931d1fff5870c17288&amp;id=41d87ff818&amp;f_id=00c684e4f0" method="post" target="_blank">
        <label htmlFor="newsletter-email" className={styles.srOnly}>Email address</label>
        <input id="newsletter-email" name="EMAIL" type="email" placeholder="Your email address" autoComplete="email" required />
        <button type="submit">Subscribe <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5"/></svg></button>
      </form>
    </section>
  </div>;
}
