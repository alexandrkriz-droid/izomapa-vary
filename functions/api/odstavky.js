// Odstávky a havárie elektřiny a vody pro obce na území mapy.
// Elektřina: ČEZ Distribuce, rozhraní banneru pro obce (api.bezstavy.cz/cezd/api/inspecttown/<kód obce RÚIAN>), jen pro čtení.
//   Odpověď ČEZ: { outages, outages_in_town: [{ id, announcement_key, opened_at, fix_expected_at, cancelled_at?, addresses: {towns:
//   [{ name, code, town_districts: [{ town_parts: [{ name, streets: [{ name, house_nums, ev_nums, street_nums }] }] }] }] } }] }.
//   Oznámení v PDF: https://cdn.bezstavy.cz/<announcement_key>. Rozhraní omezuje rychlé dotazy (429): obce se ptáme postupně.
// Voda: Vodakva (Vodárny a kanalizace Karlovy Vary): havárie z /data/export.htm, plánované opravy ze stránky „Přerušení dodávky“.
//   Text se bere doslova po odstavcích; ulice v něm najde až mapa (zná názvy svých ulic).
// Odpověď: { stav, polozky: [{ id, typ: elektrina|voda, druh: planovana|havarie, od, do, obec, ulice: [{ n, cisla }], casti, text, odkaz }],
//   chyby: [] }. Mezipaměť 30 min; starší data až 24 h, obnova na pozadí, aby návštěvník nečekal na 12 dotazů na ČEZ.
const OBCE = { 554961: 'Karlovy Vary', 537870: 'Březová', 537969: 'Otovice', 537926: 'Jenišov', 537918: 'Dalovice', 551651: 'Hory',
  537934: 'Mírová', 555258: 'Kolová', 555398: 'Nová Role', 555533: 'Sadov', 555550: 'Stanovice', 560537: 'Loket' };   // obce na území mapy (geosearch bezstavy.cz)
const CEZ = 'https://api.bezstavy.cz/cezd/api/inspecttown/';
const VODA = 'https://www.vodakva.cz/cs/o-vode/preruseni-dodavky.html';
const UA = { 'user-agent': 'izomapa-vary (vary.alexkriz.cz)' };
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));

const entity = (s) => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, '&');
const cisty = (html) => entity(html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t ]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

export function cezPolozky(j, obecKod) {
  const out = [];
  for (const o of [...(j?.outages_in_town || []), ...(j?.outages || [])]) {
    if (!o || o.cancelled_at) continue;
    const ulice = [], casti = [];
    let obec = OBCE[obecKod] || '';
    for (const t of o.addresses?.towns || []) {
      obec = t.name || obec;
      for (const d of t.town_districts || []) for (const p of d.town_parts || []) {
        if (!p.streets?.length) { casti.push(p.name); continue; }
        for (const s of p.streets) {
          const cisla = [s.street_nums, s.house_nums && 'č. p. ' + s.house_nums, s.ev_nums && 'č. ev. ' + s.ev_nums].filter(Boolean).join(', ');
          if (s.name) ulice.push({ n: s.name, cisla, cast: p.name });
          else casti.push(p.name + (cisla ? ' (' + cisla + ')' : ''));
        }
      }
    }
    out.push({ id: 'cez-' + o.id, typ: 'elektrina', druh: 'planovana', od: o.opened_at || null, do: o.fix_expected_at || null, obec, ulice, casti: [...new Set(casti)],
      text: '', odkaz: o.announcement_key ? 'https://cdn.bezstavy.cz/' + o.announcement_key : null });
  }
  return out;
}

// Vodakva: havárie a poruchy jsou ve vloženém souboru /data/export.htm (windows-1250, export z dispečinku, jinak jen věta
// „V současné době není…“), plánované opravy přímo na stránce pod nadpisem „…z důvodu plánovaných oprav“ (do dalšího nadpisu).
const VODA_HAV = 'https://www.vodakva.cz/data/export.htm';
const CP1250 = '\u20ac\ufffd\u201a\ufffd\u201e\u2026\u2020\u2021\ufffd\u2030\u0160\u2039\u015a\u0164\u017d\u0179\ufffd\u2018\u2019\u201c\u201d\u2022\u2013\u2014\ufffd\u2122\u0161\u203a\u015b\u0165\u017e\u017a\u00a0\u02c7\u02d8\u0141\u00a4\u0104\u00a6\u00a7\u00a8\u00a9\u015e\u00ab\u00ac\u00ad\u00ae\u017b\u00b0\u00b1\u02db\u0142\u00b4\u00b5\u00b6\u00b7\u00b8\u0105\u015f\u00bb\u013d\u02dd\u013e\u017c\u0154\u00c1\u00c2\u0102\u00c4\u0139\u0106\u00c7\u010c\u00c9\u0118\u00cb\u011a\u00cd\u00ce\u010e\u0110\u0143\u0147\u00d3\u00d4\u0150\u00d6\u00d7\u0158\u016e\u00da\u0170\u00dc\u00dd\u0162\u00df\u0155\u00e1\u00e2\u0103\u00e4\u013a\u0107\u00e7\u010d\u00e9\u0119\u00eb\u011b\u00ed\u00ee\u010f\u0111\u0144\u0148\u00f3\u00f4\u0151\u00f6\u00f7\u0159\u016f\u00fa\u0171\u00fc\u00fd\u0163\u02d9';
export const zCp1250 = (buf) => { let o = ''; for (const b of new Uint8Array(buf)) o += b < 128 ? String.fromCharCode(b) : CP1250[b - 128]; return o; };

function vodaZBloku(bloky, druh) {
  const out = [];
  for (const b of bloky) {
    if (/^V současné době není/i.test(b)) continue;
    const d = b.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
    const h = [...b.matchAll(/(\d{1,2})[:.](\d{2})(?!\d)/g)].filter((m) => +m[1] < 24 && +m[2] < 60);
    const kdy = (i) => d && h[i] ? `${d[3]}-${d[2].padStart(2, '0')}-${d[1].padStart(2, '0')}T${h[i][1].padStart(2, '0')}:${h[i][2]}:00` : null;   // místní čas, jak ho píšou vodárny
    let hash = 0; for (const c of b) hash = (hash * 31 + c.charCodeAt(0)) | 0;
    const jeden = h.length === 1 && druh === 'havarie';   // u havárie jediný čas = předpokládané obnovení dodávky
    out.push({ id: 'voda-' + (hash >>> 0).toString(36), typ: 'voda', druh, od: jeden ? null : kdy(0), do: jeden ? kdy(0) : kdy(1), obec: '', ulice: [], casti: [], text: b, odkaz: VODA });
  }
  return out;
}
const bloky = (html) => html.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, '').split(/<\/(?:p|li|tr|div|h\d)>|<br\s*\/?>\s*<br\s*\/?>|<hr[^>]*>/i).map(cisty).filter((x) => x.length > 8);

export function vodaHavarie(html) { return vodaZBloku(bloky(html), 'havarie'); }
export function vodaPlanovane(html) {
  const m = html.match(/z důvodu plánovaných oprav\s*<\/h\d>([\s\S]*?)(?:<h\d|<\/div>)/i);
  if (!m) throw new Error('Vodakva: stránka má jiný tvar');
  return vodaZBloku(bloky(m[1]), 'planovana');
}

async function stahni() {
  const polozky = [], chyby = [];
  for (const kod of Object.keys(OBCE)) {
    try {
      const r = await fetch(CEZ + kod, { headers: UA });
      if (r.status === 429) { await pauza(3000); const r2 = await fetch(CEZ + kod, { headers: UA }); if (!r2.ok) throw new Error(r2.status); polozky.push(...cezPolozky(await r2.json(), kod)); }
      else if (!r.ok) throw new Error(r.status);
      else polozky.push(...cezPolozky(await r.json(), kod));
    } catch (e) { chyby.push('ČEZ ' + OBCE[kod] + ': ' + e.message); }
    await pauza(900);
  }
  try {
    const r = await fetch(VODA_HAV, { headers: UA });
    if (!r.ok) throw new Error(r.status);
    polozky.push(...vodaHavarie(zCp1250(await r.arrayBuffer())));
  } catch (e) { chyby.push('Vodakva havárie: ' + e.message); }
  try {
    const r = await fetch(VODA, { headers: UA });
    if (!r.ok) throw new Error(r.status);
    polozky.push(...vodaPlanovane(await r.text()));
  } catch (e) { chyby.push('Vodakva plánované: ' + e.message); }
  const videno = new Set();
  return { stav: new Date().toISOString(), polozky: polozky.filter((p) => !videno.has(p.id) && videno.add(p.id)), chyby };
}

export async function onRequest(context = {}) {
  const hlav = { 'content-type': 'application/json; charset=utf-8' };
  const cache = caches.default, key = new Request('https://izomapa.odstavky/v1'), staleKey = new Request('https://izomapa.odstavky/v1#stale');
  const fresh = await cache.match(key);
  if (fresh) return fresh;
  const obnov = async () => {
    const d = await stahni();
    if (d.chyby.length && !d.polozky.length && d.chyby.length > Object.keys(OBCE).length) throw new Error('vše selhalo');
    const body = JSON.stringify(d);
    await cache.put(key, new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=1800' } }));
    await cache.put(staleKey, new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=86400' } }));
    return body;
  };
  const stale = await cache.match(staleKey);
  if (stale) {                                              // hned staré, obnova na pozadí (jen jedna naráz: zámek na 2 min)
    const zamek = new Request('https://izomapa.odstavky/zamek');
    if (!(await cache.match(zamek))) {
      await cache.put(zamek, new Response('1', { headers: { 'cache-control': 'public, max-age=120' } }));
      context.waitUntil?.(obnov().catch(() => {}));
    }
    return new Response(stale.body, { headers: { ...hlav, 'cache-control': 'no-cache' } });
  }
  try { return new Response(await obnov(), { headers: { ...hlav, 'cache-control': 'no-cache' } }); }
  catch { return new Response('{"polozky":[],"chyba":true}', { status: 502, headers: hlav }); }
}
