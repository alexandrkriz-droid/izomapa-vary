// Cloudflare Pages Function: aircraft near the map from adsb.lol (ODbL, no key).
// Browsers cannot call adsb.lol or OpenSky directly (no CORS for other origins), so the map asks this endpoint.
// Query: lamin, lamax, lomin, lomax (the box the map sends); answer is cached for 15 s for all visitors.
export async function onRequest({ request }) {
  const q = new URL(request.url).searchParams;
  const n = (k) => Number.parseFloat(q.get(k));
  const [la0, la1, lo0, lo1] = ['lamin', 'lamax', 'lomin', 'lomax'].map(n);
  if (![la0, la1, lo0, lo1].every(Number.isFinite)) return new Response('{"ac":[]}', { status: 400, headers: { 'content-type': 'application/json' } });
  const lat = ((la0 + la1) / 2).toFixed(2), lon = ((lo0 + lo1) / 2).toFixed(2);
  const src = `https://api.adsb.lol/v2/point/${lat}/${lon}/35`;
  const cache = caches.default, key = new Request(src);
  const staleKey = new Request(src + '#stale');                 // poslední dobrá odpověď na 10 min (adsb.lol občas odmítne)
  let r = await cache.match(key);
  if (!r) {
    let up = null;                                             // adsb.lol asi polovinu dotazů z Cloudflare odmítne -> až 3 pokusy hned za sebou
    for (const cekat of [0, 300, 700]) {
      if (cekat) await new Promise((ok) => setTimeout(ok, cekat));
      try { up = await fetch(src, { headers: { 'user-agent': 'izomapa' }, signal: AbortSignal.timeout(1100) }); } catch { up = null; }
      if (up && up.ok) break;
    }
    if (!up || !up.ok) {
      const stale = await cache.match(staleKey);   // prohlížeči bez ukládání: stará kopie se nesmí držet 10 minut (letadla skákala zpátky)
      if (stale) return new Response(stale.body, { headers: { 'content-type': stale.headers.get('content-type') || 'application/json', 'cache-control': 'no-store' } });
      return new Response('{"ac":[]}', { status: 502, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-zdroj': String(up ? up.status : 'chyba') } });
    }
    const body = await up.text(), ct = 'application/json; charset=utf-8';
    r = new Response(body, { headers: { 'content-type': ct, 'cache-control': 'public, max-age=15' } });
    await cache.put(key, r.clone());
    await cache.put(staleKey, new Response(body, { headers: { 'content-type': ct, 'cache-control': 'public, max-age=600' } }));
  }
  return r;
}
