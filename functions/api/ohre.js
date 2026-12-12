// Cloudflare Pages Function: živý stav vodních toků z otevřených dat ČHMÚ (opendata.chmi.cz, hydrologie „now“).
// Prohlížeč na ČHMÚ přímo nesmí (bez CORS), proto mapa volá tento endpoint. Stanice: ?st=0-203-1-214000,0-203-1-210100
// Odpověď: { cas, stanice: { objID: { H: [[ms, cm]…], Q: […], TH: […], H_F: […], Q_F: […] } } }, posledních 24 h + předpověď.
// Data ČHMÚ se obnovují po 10 min → mezipaměť 5 min pro všechny návštěvníky, poslední dobrá odpověď 6 h při výpadku.
const DOVOLENE = /^0-203-1-\d{6}$/;
const RADY = ['H', 'Q', 'TH', 'H_F', 'Q_F'];

async function stanice(id) {
  const r = await fetch(`https://opendata.chmi.cz/hydrology/now/data/${id}.json`, { headers: { 'user-agent': 'izomapa' } });
  if (!r.ok) throw new Error('ČHMÚ ' + r.status);
  const d = await r.json(), o = d?.objList?.[0];
  if (!o) throw new Error('ČHMÚ bez dat');
  const od = Date.now() - 24 * 3600e3, out = {};
  for (const ts of o.tsList || []) {
    if (!RADY.includes(ts.tsConID)) continue;
    const prognoza = ts.tsConID.endsWith('_F');
    out[ts.tsConID] = (ts.tsData || [])
      .map((p) => [Date.parse(p.dt), p.value])
      .filter(([t, v]) => Number.isFinite(t) && v != null && (prognoza || t >= od));
  }
  return out;
}

export async function onRequest({ request }) {
  const ids = (new URL(request.url).searchParams.get('st') || '').split(',').filter((s) => DOVOLENE.test(s)).slice(0, 6).sort();
  const hlav = { 'content-type': 'application/json; charset=utf-8' };
  if (!ids.length) return new Response('{"stanice":{}}', { status: 400, headers: hlav });
  const src = 'https://izomapa.ohre/' + ids.join(',');
  const cache = caches.default, key = new Request(src), staleKey = new Request(src + '#stale');
  let r = await cache.match(key);
  if (r) return r;
  try {
    const vals = await Promise.all(ids.map(stanice));
    const body = JSON.stringify({ cas: Date.now(), stanice: Object.fromEntries(ids.map((id, i) => [id, vals[i]])) });
    r = new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=300' } });
    await cache.put(key, r.clone());
    await cache.put(staleKey, new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=21600' } }));
    return r;
  } catch {
    const stale = await cache.match(staleKey);
    return stale || new Response('{"stanice":{}}', { status: 502, headers: hlav });
  }
}
