'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import SocialLinks from './SocialLinks';
import { navigation as links, site } from '../data/site.js';
import { isPlainPrimaryClick, scrollToAnchor } from '../anchor-navigation.js';

const desktopLinks = links;


function MenuGlyph({ open }) {
  return <span className={`menu-glyph${open ? ' is-cross' : ''}`} aria-hidden="true"><span /><span /></span>;
}

export default function Navigation({ onSubpage = false }) {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(onSubpage);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const brand = useRef(null);
  const closeButton = useRef(null);
  const openState = useRef(false);
  const closeTimer = useRef(null);
  const frames = useRef([]);
  const destination = useRef(null);
  const restoreScroll = useRef(null);

  const finishClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    if (!dialog.current?.open) return;
    gsap.killTweensOf(dialog.current);
    const labels = dialog.current.querySelectorAll('.desktop-menu-links a > span');
    gsap.killTweensOf(labels);
    gsap.set(labels, { clearProps: 'transform,opacity' });
    dialog.current.close();
    gsap.set(dialog.current, { clearProps: 'clipPath' });
    restoreScroll.current?.();
    restoreScroll.current = null;
    window.dispatchEvent(new Event('kaysin:menu-close'));
    const href = destination.current;
    destination.current = null;
    if (href) {
      const target = document.querySelector(href);
      window.history.pushState(null, '', href);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        scrollToAnchor(href);
      }
    } else {
      trigger.current?.focus({ preventScroll: true });
    }
  }, []);

  const closeMenu = useCallback((href = null, immediate = false) => {
    const panel = dialog.current;
    openState.current = false;
    setOpen(false);
    destination.current = href;
    if (panel) gsap.killTweensOf(panel.querySelectorAll('.desktop-menu-links a > span'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!panel || immediate || reduce) {
      if (panel) gsap.set(panel, { clearProps: 'clipPath' });
      finishClose();
      return;
    }
    gsap.killTweensOf(panel);
    if (getComputedStyle(panel).clipPath === 'none') {
      gsap.set(panel, { clipPath: `circle(150vmax at ${panel.style.getPropertyValue('--menu-x')} ${panel.style.getPropertyValue('--menu-y')})` });
    }
    gsap.to(panel, {
      clipPath: `circle(0px at ${panel.style.getPropertyValue('--menu-x')} ${panel.style.getPropertyValue('--menu-y')})`,
      duration: 0.32,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: finishClose,
    });
  }, [finishClose]);

  const openMenu = useCallback(() => {
    const panel = dialog.current;
    if (!panel) return;
    window.clearTimeout(closeTimer.current);
    frames.current.forEach(frame => window.cancelAnimationFrame(frame));
    frames.current = [];
    destination.current = null;
    const rect = trigger.current.getBoundingClientRect();
    panel.style.setProperty('--menu-x', `${rect.right - 16}px`);
    panel.style.setProperty('--menu-y', `${rect.top + rect.height / 2}px`);
    panel.style.setProperty('--menu-button-top', `${rect.top}px`);
    panel.style.setProperty('--menu-button-left', `${rect.left}px`);
    panel.style.setProperty('--menu-button-width', `${rect.width}px`);
    panel.style.setProperty('--menu-button-height', `${rect.height}px`);
    const alreadyOpen = panel.open;
    if (!panel.open) {
      const previous = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      restoreScroll.current = () => { document.documentElement.style.overflow = previous; };
      panel.showModal();
    }
    openState.current = true;
    setOpen(true);
    window.dispatchEvent(new Event('kaysin:menu-open'));
    closeButton.current?.focus({ preventScroll: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const origin = `circle(0px at ${rect.right - 16}px ${rect.top + rect.height / 2}px)`;
    const expanded = `circle(150vmax at ${rect.right - 16}px ${rect.top + rect.height / 2}px)`;
    gsap.killTweensOf(panel);
    // Keep the expanded mask until close so the open dialog doesn't switch
    // clipping/compositing state immediately after its reveal.
    if (reduce) gsap.set(panel, { clearProps: 'clipPath' });
    else if (alreadyOpen) gsap.to(panel, { clipPath: expanded, duration: 0.5, ease: 'power3.out', overwrite: true });
    else gsap.fromTo(panel, { clipPath: origin }, { clipPath: expanded, duration: 0.5, ease: 'power3.out', overwrite: true });
    const labels = panel.querySelectorAll('.desktop-menu-links a > span');
    gsap.killTweensOf(labels);
    if (reduce) gsap.set(labels, { clearProps: 'transform,opacity' });
    else if (alreadyOpen) gsap.to(labels, { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' });
    else gsap.fromTo(labels, { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.16, stagger: 0.075, ease: 'power3.out', overwrite: true, clearProps: 'transform,opacity' });
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 701px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onResize = () => { if (desktop.matches && dialog.current?.open) closeMenu(null, true); };
    const onReduce = () => {
      if (!reduce.matches || !dialog.current?.open) return;
      if (!openState.current) return finishClose();
      gsap.killTweensOf(dialog.current);
      gsap.set(dialog.current, { clearProps: 'clipPath' });
      const labels = dialog.current.querySelectorAll('.desktop-menu-links a > span');
      gsap.killTweensOf(labels);
      gsap.set(labels, { clearProps: 'transform,opacity' });
    };
    const updateOrigin = () => {
      if (!dialog.current?.open || desktop.matches) return;
      const rect = trigger.current.getBoundingClientRect();
      dialog.current.style.setProperty('--menu-x', `${rect.right - 16}px`);
      dialog.current.style.setProperty('--menu-y', `${rect.top + rect.height / 2}px`);
    };
    window.addEventListener('resize', updateOrigin, { passive: true });
    desktop.addEventListener('change', onResize);
    reduce.addEventListener('change', onReduce);
    return () => {
      window.removeEventListener('resize', updateOrigin);
      desktop.removeEventListener('change', onResize);
      reduce.removeEventListener('change', onReduce);
      frames.current.forEach(frame => window.cancelAnimationFrame(frame));
      if (dialog.current) {
        gsap.killTweensOf(dialog.current);
        gsap.killTweensOf(dialog.current.querySelectorAll('.desktop-menu-links a > span'));
      }
      restoreScroll.current?.();
      window.dispatchEvent(new Event('kaysin:menu-close'));
    };
  }, [closeMenu, finishClose]);

  useEffect(() => {
    const update = () => {
      const scrolled = onSubpage || window.scrollY > 80;
      if (!scrolled && document.activeElement === brand.current) trigger.current?.focus({ preventScroll: true });
      setCompact(scrolled);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [onSubpage]);


  function follow(event, href) {
    if (!isPlainPrimaryClick(event)) return;
    event.preventDefault();
    closeMenu(href);
  }

  function trapTab(event) {
    if (event.key !== 'Tab') return;
    const items = [...dialog.current.querySelectorAll('a[href],button')].filter(item => item.getClientRects().length);
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className={`nav-shell${onSubpage ? ' nav-shell-subpage' : ''}`}>
    <header className={`site-header page-gutter${compact ? ' is-compact' : ''}${onSubpage ? ' is-subpage' : ''}`}>
      <a ref={brand} className="nav-sticky-brand" href={onSubpage ? '/' : '#top'} aria-label={onSubpage ? 'Kaysin home' : 'Kaysin, back to top'}><img src="/images/wordmark-white.svg" width="666" height="102" alt="" /></a>
      <div className="nav-social"><SocialLinks /></div>
      <nav className="desktop-navigation" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={onSubpage && href.startsWith('#') ? `/${href}` : href}>{label}</a>)}
      </nav>
      <button ref={trigger} className="menu-toggle" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" aria-haspopup="dialog" onClick={openMenu}>
        <span className="desktop-menu-label">Menu</span><span className="mobile-menu-glyph"><MenuGlyph open={open} /></span>
      </button>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="mobile-menu"
        data-open={open}
        aria-label="Site navigation"
        onCancel={event => { event.preventDefault(); closeMenu(); }}
        onKeyDown={trapTab}
      >
        <div className="menu-content">
        <div className="mobile-menu-header">
          <a className="nav-brand" href={onSubpage ? '/' : '#top'} onClick={onSubpage ? undefined : event => follow(event, '#top')} aria-label="Kaysin home"><img src="/images/wordmark.svg" width="782" height="125" alt="" /></a>
          <button ref={closeButton} className="menu-toggle" type="button" aria-label="Close menu" onClick={() => openState.current ? closeMenu() : openMenu()}>
            <span className="menu-close-label">{open ? 'Close' : 'Menu'}</span><MenuGlyph open={open} />
          </button>
        </div>
        <nav className="desktop-menu-links" aria-label="Main navigation">
          {desktopLinks.map(([label, href]) => <a key={label} href={onSubpage && href.startsWith('#') ? `/${href}` : href} onClick={onSubpage || !href.startsWith('#') ? undefined : event => follow(event, href)}><span>{label}</span></a>)}
        </nav>
        <div className="desktop-menu-contacts"><div><strong>Bookings</strong><a href={`mailto:${site.bookingEmail}`}>{site.bookingEmail}</a></div><div><strong>Management</strong><a href={`mailto:${site.managementEmail}`}>{site.managementEmail}</a></div></div>
        <div className="menu-footer">
          <SocialLinks />
        </div>
        </div>
      </dialog>
    </header>
    </div>
  );
}
