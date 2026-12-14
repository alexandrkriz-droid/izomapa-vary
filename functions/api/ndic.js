// Uzavírky a dopravní události z NDIC (ŘSD, Jednotný systém dopravních informací) pro doplněk Uzavírky.
// POST /api/ndic: NDIC sem posílá zprávy DATEX II v2.3 (SituationPublication) metodou HTTP PUSH při každé změně,
//   chráněno Basic Auth (tajné proměnné NDIC_USER a NDIC_PASS v Cloudflare). Tělo může být gzip. Uloží se jen události,
//   které mají aspoň jeden bod v obdélníku mapy (+ 1 km), do D1 tabulky uzavirky (migrace 0003).
// GET /api/uzavirky: platné události pro mapu (skončené ne, budoucí jen do 3 dnů), mezipaměť 2 min.
// Podmínky ŘSD (Podmínky použití DISP v1.0.4): text komentáře se ukládá i ukazuje DOSLOVA, jinak by se nesměl uvádět zdroj NDIC;
//   surová data dál nešíříme – odpověď je jen výtah pro mapu a cizím webům (Sec-Fetch-Site: cross-site) se nevydá.

const BBOX = { lon0: 12.767, lon1: 12.925, lat0: 50.173, lat1: 50.276 };   // geo.bbox_lonlat(1000) pro 16 čtverců Varů
const json = (d, s = 200, cc = 'no-store') => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cc } });

function stejne(a, b) {                                  // porovnání v konstantním čase
  if (!a || !b || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function overeno(req, env) {
  const h = req.headers.get('authorization') || '';
  if (!h.startsWith('Basic ') || !env.NDIC_USER || !env.NDIC_PASS) return false;
  let dec = ''; try { dec = atob(h.slice(6)); } catch { return false; }
  const i = dec.indexOf(':');
  const u = stejne(dec.slice(0, i), env.NDIC_USER), p = stejne(dec.slice(i + 1), env.NDIC_PASS);   // obojí vždy, ať čas neprozradí, co sedí
  return u && p;
}

async function telo(req) {
  const buf = new Uint8Array(await req.arrayBuffer());
  const gz = buf[0] === 0x1f && buf[1] === 0x8b;      // gzip i bez hlavičky Content-Encoding
  if (!gz) return new TextDecoder().decode(buf);
  const s = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return await new Response(s).text();
}

// ---------- DATEX II: lehké čtení bez DOMParseru (ve Workeru není) ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const odent = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) => e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()]);
const bezNs = (x) => x.replace(/<(\/?)[A-Za-z0-9_]+:/g, '<$1');      // <d2:situation> -> <situation>
function bloky(xml, tag) {                                         // obsah všech <tag …>…</tag> (bez vnoření stejného tagu)
  const out = [], re = new RegExp(`<${tag}(\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g');
  let m; while ((m = re.exec(xml))) out.push({ attr: m[1] || '', body: m[2] });
  return out;
}
const prvni = (xml, tag) => { const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`)); return m ? odent(m[1].trim()) : null; };
const atr = (attr, name) => { const m = attr.match(new RegExp(`(?:^|\\s)(?:[A-Za-z0-9_]+:)?${name}="([^"]*)"`)); return m ? m[1] : null; };

// druh události podle typu záznamu a typu opatření
const UPLNA = /^(roadClosed|carriagewayClosures|bridgeClosed|tunnelClosed|closedPermanentlyForTheWinter)$/;
const CASTECNA = /^(laneClosures|narrowLanes|singleAlternateLineTraffic|contraflow|lanesDeviated|intermittentShortTermClosures|newRoadworksLayout|overnightClosures|useOfSpecifiedLanesOrCarriagewaysAllowed|keepToTheLeft|keepToTheRight|rushHourLaneInUse|hardShoulderRunningInOperation)$/;
const TYP = { uplna: 'Úplná uzavírka', castecna: 'Částečná uzavírka', nehoda: 'Nehoda', jine: 'Dopravní událost' };
const VAHA = { uplna: 3, nehoda: 2, castecna: 1, jine: 0 };

function zaznam(r) {
  const typ = atr(r.attr, 'type') || '';
  const opatreni = [...r.body.matchAll(/<(?:roadOrCarriagewayOrLaneManagementType|roadMaintenanceType|networkManagementType|generalNetworkManagementType)>([^<]+)</g)].map((m) => m[1].trim());
  let druh = 'jine';
  if (/Accident/.test(typ)) druh = 'nehoda';
  else if (opatreni.some((o) => UPLNA.test(o)) || /<(?:roadOrCarriagewayOrLaneManagementType)>\s*roadClosed/.test(r.body)) druh = 'uplna';
  else if (opatreni.some((o) => CASTECNA.test(o)) || /MaintenanceWorks|ConstructionWorks|Roadworks/i.test(typ)) druh = 'castecna';
  if (druh !== 'nehoda' && /úplná uzavírka/i.test(r.body)) druh = 'uplna';   // NDIC píše druh i do komentáře („úplná uzavírka provozu…“)
  const kom = bloky(r.body, 'generalPublicComment').map((c) => {
    const v = bloky(c.body, 'value'), cs = v.find((x) => /lang="cs"/.test(x.attr)) || v[0];
    return cs ? odent(cs.body.trim()) : null;
  }).filter(Boolean);
  // body úseku: souřadnice mimo „locationForDisplay“ (to je jen jeden bod pro značku) v pořadí, jak jdou
  const bezDispl = r.body.replace(/<locationForDisplay>[\s\S]*?<\/locationForDisplay>/g, '');
  const pts = [];
  for (const m of bezDispl.matchAll(/<latitude>\s*([-\d.]+)\s*<\/latitude>\s*<longitude>\s*([-\d.]+)\s*<\/longitude>/g)) pts.push(+m[1], +m[2]);
  for (const m of bezDispl.matchAll(/<posList[^>]*>([^<]+)<\/posList>/g)) {          // gml: „lat lon lat lon …“
    const n = m[1].trim().split(/\s+/).map(Number); for (let i = 0; i + 1 < n.length; i += 2) pts.push(n[i], n[i + 1]);
  }
  const displ = r.body.match(/<locationForDisplay>\s*<latitude>\s*([-\d.]+)\s*<\/latitude>\s*<longitude>\s*([-\d.]+)/);
  const cara = []; for (let i = 0; i + 1 < pts.length; i += 2) if (!(cara.length && cara[cara.length - 2] === pts[i] && cara[cara.length - 1] === pts[i + 1])) cara.push(pts[i], pts[i + 1]);
  if (!cara.length && displ) cara.push(+displ[1], +displ[2]);
  return {
    druh, kom,
    od: prvni(r.body, 'overallStartTime'), do: prvni(r.body, 'overallEndTime'),
    nazev: prvni(r.body, 'roadName') || prvni(r.body, 'streetName') || prvni(r.body, 'roadNumber'),
    konec: /<(end|cancel)>\s*true\s*</.test(r.body) || /<validityStatus>\s*suspended\s*</.test(r.body),
    cara,
  };
}

export function situace(xmlRaw) {
  const xml = bezNs(xmlRaw), out = [];
  for (const s of bloky(xml, 'situation')) {
    const id = atr(s.attr, 'id'); if (!id) continue;
    const zz = bloky(s.body, 'situationRecord').map(zaznam);
    if (!zz.length) continue;
    const druh = zz.reduce((a, z) => (VAHA[z.druh] > VAHA[a] ? z.druh : a), 'jine');
    const kom = [...new Set(zz.flatMap((z) => z.kom))];
    const od = zz.map((z) => z.od).filter(Boolean).sort()[0] || null;
    const dd = zz.map((z) => z.do); const doo = dd.some((d) => !d) ? null : dd.sort().slice(-1)[0];
    let nazev = zz.map((z) => z.nazev).find(Boolean) || null;
    if (!nazev && kom[0]) nazev = kom[0].split(',')[0].replace(/^ulice\s+/i, '').trim().slice(0, 60) || null;
    out.push({ id, ver: atr(s.attr, 'version') || '', druh, typ: TYP[druh], nazev, popis: kom.join('\n'), od, do: doo,
      cary: zz.map((z) => z.cara).filter((c) => c.length >= 2), konec: zz.every((z) => z.konec) });
  }
  return out;
}

const vMape = (s) => s.cary.some((c) => { for (let i = 0; i + 1 < c.length; i += 2) if (c[i] >= BBOX.lat0 && c[i] <= BBOX.lat1 && c[i + 1] >= BBOX.lon0 && c[i + 1] <= BBOX.lon1) return true; return false; });

export async function prijem(req, env) {
  if (!overeno(req, env)) return new Response('Unauthorized', { status: 401, headers: { 'www-authenticate': 'Basic realm="ndic"' } });
  let xml; try { xml = await telo(req); } catch { return new Response('Bad body', { status: 400 }); }
  const vse = situace(xml), nase = vse.filter(vMape);
  const st = [];
  for (const s of nase) {
    if (s.konec) { st.push(env.DB.prepare('DELETE FROM uzavirky WHERE id = ?').bind(s.id)); continue; }
    st.push(env.DB.prepare(`INSERT INTO uzavirky (id, ver, druh, typ, nazev, popis, od, do, cary, zmeneno) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(id) DO UPDATE SET ver = excluded.ver, druh = excluded.druh, typ = excluded.typ, nazev = excluded.nazev, popis = excluded.popis,
        od = excluded.od, do = excluded.do, cary = excluded.cary, zmeneno = excluded.zmeneno WHERE excluded.ver >= uzavirky.ver OR uzavirky.ver = ''`)
      .bind(s.id, s.ver, s.druh, s.typ, s.nazev, s.popis, s.od, s.do, JSON.stringify(s.cary)));
  }
  // ukončené situace, které v okolí mapy byly a teď jsou bez bodů v mapě (přesun mimo), se smažou podle id
  for (const s of vse) if (s.konec && !vMape(s)) st.push(env.DB.prepare('DELETE FROM uzavirky WHERE id = ?').bind(s.id));
  const vcera = new Date(Date.now() - 864e5).toISOString();
  st.push(env.DB.prepare('DELETE FROM uzavirky WHERE do IS NOT NULL AND do < ?').bind(vcera));
  st.push(env.DB.prepare('INSERT INTO ndic_log (velikost, situaci, v_mape, ukazka) VALUES (?, ?, ?, ?)').bind(xml.length, vse.length, nase.length, xml.slice(0, 4000)));
  st.push(env.DB.prepare('DELETE FROM ndic_log WHERE id NOT IN (SELECT id FROM ndic_log ORDER BY id DESC LIMIT 20)'));
  await env.DB.batch(st);
  return new Response('OK', { status: 200, headers: { 'content-type': 'text/plain' } });
}

export async function seznam(req, env) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 });
  const r = await env.DB.prepare('SELECT id, druh, typ, nazev, popis, od, do, cary FROM uzavirky').all();
  const now = Date.now(), za3 = now + 3 * 864e5;
  const udalosti = (r.results || []).filter((u) => (!u.do || Date.parse(u.do) > now) && (!u.od || Date.parse(u.od) < za3))
    .map((u) => ({ ...u, cary: JSON.parse(u.cary) }));
  const z = await env.DB.prepare('SELECT MAX(cas) c FROM ndic_log').first();
  return json({ zdroj: 'NDIC', stav: z?.c ? z.c.replace(' ', 'T') + 'Z' : null, udalosti }, 200, 'public, max-age=120');
}
