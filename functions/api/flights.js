// Cloudflare Pages Function: aircraft near the map from adsb.lol (ODbL, no key).
// Browsers cannot call adsb.lol or OpenSky directly (no CORS for other origins), so the map asks this endpoint.
// Query: lamin, lamax, lomin, lomax (the box the map sends); answer is cached for 15 s for all visitors.
const WEDOS = 'https://letadla.alexkriz.cz/';                // outputs/izomapa-vary/letadla-wedos; pevně okolí Karlových Varů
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
    let up = null;                                             // nejdřív prostředník na Wedosu (vlastní adresa, adsb.lol ho neomezuje), pak adsb.lol přímo (z Cloudflare často 429)
    for (const url of [WEDOS, src]) {
      try { up = await fetch(url, { headers: { 'user-agent': 'izomapa' }, signal: AbortSignal.timeout(url === WEDOS ? 2500 : 1500) }); } catch { up = null; }
      if (up && up.ok && (up.headers.get('content-type') || '').includes('json')) break;
      up = null;
    }
    if (!up || !up.ok) {
      const stale = await cache.match(staleKey);   // prohlížeči bez ukládání: stará kopie se nesmí držet 10 minut (letadla skákala zpátky)
      if (stale) return new Response(stale.body, { headers: { 'content-type': stale.headers.get('content-type') || 'application/json', 'cache-control': 'no-store' } });
      return new Response('{"ac":[]}', { status: 502, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-zdroj': String(up ? up.status : 'chyba') } });
    }
    const body = await up.text(), ct = 'application/json; charset=utf-8';
    r = new Response(body, { headers: { 'content-type': ct, 'cache-control': 'public, max-age=15', 'x-zdroj': up.url.startsWith(WEDOS) ? 'wedos' : 'primo' } });
    await cache.put(key, r.clone());
    await cache.put(staleKey, new Response(body, { headers: { 'content-type': ct, 'cache-control': 'public, max-age=600' } }));
  }
  return r;
}
