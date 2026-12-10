// Anchor navigation works even when the optional smooth-scroll island is absent.
export function scrollToAnchor(href) {
  const target = document.querySelector(href);
  if (!target) return;
  const event = new CustomEvent('kaysin:scroll-to', { detail: href, cancelable: true });
  if (window.dispatchEvent(event)) {
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
}

export function isPlainPrimaryClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
