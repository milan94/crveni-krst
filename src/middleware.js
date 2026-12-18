import { defineMiddleware } from 'astro:middleware';
import { htmlToLatin } from './lib/translit.js';

// Svaka strana postoji dva puta: /strana (ćirilica) i /lat/strana (latinica).
// Za latinične adrese gotov HTML se ovdje preslovljava.
// Kad sajt nije u korijenu (pregled na GitHub Pages, BASE=/crveni-krst), svim
// lokalnim linkovima se dodaje taj prefiks, pa u kodu linkovi ostaju "/strana".
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const ATTR = /(\s(?:href|src|action)=")\/(?!\/)/g;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const path = BASE && context.url.pathname.startsWith(BASE) ? context.url.pathname.slice(BASE.length) || '/' : context.url.pathname;
  const isLat = path === '/lat' || path.startsWith('/lat/');
  const type = response.headers.get('content-type') || '';
  if ((!isLat && !BASE) || !type.includes('text/html')) return response;
  let html = await response.text();
  // Astro svojim fajlovima (_astro/...) već dodaje prefiks: skini ga, pa ga dodaj svima jednako.
  if (BASE) html = html.replaceAll(`="${BASE}/`, '="/');
  if (isLat) html = htmlToLatin(html);
  if (BASE) html = html.replace(ATTR, `$1${BASE}/`);
  return new Response(html, { status: response.status, headers: response.headers });
});
