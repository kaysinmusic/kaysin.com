// A review sitemap for inspection only; robots.txt intentionally does not advertise it.
export function GET({ site }) {
  const urls = ['/', '/music/'].map(path => `  <url><loc>${new URL(path, site).href.replace(/&/g, '&amp;')}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
