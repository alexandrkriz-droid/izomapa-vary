// Výstrahy ČHMÚ pro Karlovy Vary (otevřená data opendata.chmi.cz, formát CAP 1.2, dokumentace v alerts/metadata).
// ČHMÚ dává do složky alerts/cap/ soubor alert_cap_50_DDHHMM.xml po každé změně; poslední je ten s nejnovějším časem
// ve výpisu složky. Soubor má ~1,5 MB a výstrahy pro celou republiku: bereme jen české bloky <info>, které se týkají
// ORP Karlovy Vary (CISORP 4103), a bez „Žádná výstraha“ a bez minimálního stupně.
// Odpověď: { stav, vystrahy: [{ jev, barva, od, do, popis, pokyny, vyhled }] }. Mezipaměť 10 min, poslední dobrá 12 h.
const ORP = '4103';
const SLOZKA = 'https://opendata.chmi.cz/meteorology/weather/alerts/cap/';
const BARVA = { Moderate: 'zluta', Severe: 'oranzova', Extreme: 'cervena', Unknown: 'zluta' };
const MESICE = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

const text = (blok, tag) => {
  const m = blok.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
  return m ? m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').trim() : '';
};

// nejnovější soubor podle data ve výpisu složky (názvy se každý měsíc opakují, takže rozhoduje datum, ne název)
export function posledni(vypis) {
  let best = null, bestT = 0;
  for (const m of vypis.matchAll(/href="(alert_cap_50_\d{6}\.xml)">[^<]*<\/a>\s+(\d{2})-([A-Z][a-z]{2})-(\d{4}) (\d{2}):(\d{2})/g)) {
    const t = Date.UTC(+m[4], MESICE[m[3]], +m[2], +m[5], +m[6]);
    if (t > bestT) { bestT = t; best = m[1]; }
  }
  return best;
}

export function vyber(xml, ted = Date.now(), orp = ORP) {
  if (/<msgType>Cancel<\/msgType>/.test(xml.slice(0, 2000))) return [];
  const out = [], videno = new Set();
  for (const blok of xml.split('<info>').slice(1)) {
    if (text(blok, 'language') !== 'cs') continue;
    const jev = text(blok, 'event'), sev = text(blok, 'severity');
    if (!jev || /^Žádn/.test(jev) || sev === 'Minor') continue;
    if (!blok.includes(`<value>${orp}</value>`)) continue;
    const od = text(blok, 'onset') || text(blok, 'effective'), konec = text(blok, 'expires');
    if (konec && Date.parse(konec) < ted) continue;
    const klic = jev + '|' + od;
    if (videno.has(klic)) continue;
    videno.add(klic);
    out.push({ jev, barva: BARVA[sev] || 'zluta', od, do: konec || null, popis: text(blok, 'description'), pokyny: text(blok, 'instruction'),
      vyhled: sev === 'Unknown' || /výhled/i.test(jev) });
  }
  const poradi = { cervena: 0, oranzova: 1, zluta: 2 };
  return out.sort((a, b) => poradi[a.barva] - poradi[b.barva] || Date.parse(a.od) - Date.parse(b.od));
}

export async function onRequest() {
  const hlav = { 'content-type': 'application/json; charset=utf-8' };
  const cache = caches.default, key = new Request('https://izomapa.vystrahy/kv'), staleKey = new Request('https://izomapa.vystrahy/kv#stale');
  let r = await cache.match(key);
  if (r) return r;
  try {
    const v = await fetch(SLOZKA, { headers: { 'user-agent': 'izomapa' } });
    if (!v.ok) throw new Error('ČHMÚ ' + v.status);
    const soubor = posledni(await v.text());
    if (!soubor) throw new Error('ČHMÚ bez souboru');
    const x = await fetch(SLOZKA + soubor, { headers: { 'user-agent': 'izomapa' } });
    if (!x.ok) throw new Error('ČHMÚ ' + x.status);
    const body = JSON.stringify({ stav: new Date().toISOString(), soubor, vystrahy: vyber(await x.text()) });
    r = new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=600' } });
    await cache.put(key, r.clone());
    await cache.put(staleKey, new Response(body, { headers: { ...hlav, 'cache-control': 'public, max-age=43200' } }));
    return r;
  } catch {
    const stale = await cache.match(staleKey);
    if (stale) return stale;
    return new Response('{"vystrahy":[],"chyba":true}', { status: 502, headers: hlav });
  }
}
