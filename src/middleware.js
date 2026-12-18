import { defineMiddleware } from 'astro:middleware';
import { htmlToLatin } from './lib/translit.js';

// Svaka strana postoji dva puta: /strana (ćirilica) i /lat/strana (latinica).
// Za latinične adrese gotov HTML se ovdje preslovljava.
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const isLat = context.url.pathname === '/lat' || context.url.pathname.startsWith('/lat/');
  const type = response.headers.get('content-type') || '';
  if (!isLat || !type.includes('text/html')) return response;
  const html = await response.text();
  return new Response(htmlToLatin(html), { status: response.status, headers: response.headers });
});
