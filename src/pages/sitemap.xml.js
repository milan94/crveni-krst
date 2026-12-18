// Мапа сајта за претраживаче: све стране на оба писма.
const strane = ['/', '/trebam-pomoc', '/zelim-pomoci', '/zelim-pomoci/daj-krv', '/zelim-pomoci/volonter', '/zelim-pomoci/doniraj', '/zelim-pomoci/clanstvo', '/zelim-pomoci/firme', '/ko-smo', '/ko-smo/sta-radimo', '/ko-smo/istorijat', '/ko-smo/organizacija', '/ko-smo/dokumenti', '/vijesti', '/kontakt'];
export function GET({ site }) {
  const url = (p) => new URL(p, site).href;
  const lat = (p) => (p === '/' ? '/lat/' : '/lat' + p);
  const stavke = strane.flatMap((p) => [p, lat(p)].map((u) => `<url><loc>${url(u)}</loc><xhtml:link rel="alternate" hreflang="sr-Cyrl" href="${url(p)}"/><xhtml:link rel="alternate" hreflang="sr-Latn" href="${url(lat(p))}"/></url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${stavke.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
