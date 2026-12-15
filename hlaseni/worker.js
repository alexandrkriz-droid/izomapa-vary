// Volitelný server pro hlášení nepřesností (Cloudflare Worker + databáze D1): statický web ze site/,
// POST /api/report uloží hlášení z mapy, /admin je přehled hlášení. Návod je v README (Hlášení nepřesností).
// /admin a /api/admin/* chrání heslo (HTTP Basic, secret ADMIN_PASSWORD: `npx wrangler secret put ADMIN_PASSWORD`).
// Uživatelské jméno se nekontroluje. Ukládá se jen text hlášení a hash IP adresy (kvůli limitu), ne IP samotná.
// POST /api/ndic přijímá uzavírky z NDIC, GET /api/uzavirky je dává mapě (functions/api/ndic.js, tabulka uzavirky).
// POST /api/u je počítadlo akcí v mapě (tabulka udalosti: den, název, součet; nic o návštěvníkovi), přehled v /admin.
import { onRequest as flights } from '../functions/api/flights.js';
import { onRequest as pluhy } from '../functions/api/pluhy.js';
import { onRequest as ohre } from '../functions/api/ohre.js';
import { onRequest as vystrahy } from '../functions/api/vystrahy.js';
import { onRequest as odstavky } from '../functions/api/odstavky.js';
import { prijem as ndicPrijem, seznam as uzavirky } from '../functions/api/ndic.js';
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
}

function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const h = req.headers.get('authorization') || '';
  if (!h.startsWith('Basic ')) return false;
  let dec = ''; try { dec = atob(h.slice(6)); } catch { return false; }
  const pass = dec.slice(dec.indexOf(':') + 1);
  // porovnání v konstantním čase
  if (pass.length !== env.ADMIN_PASSWORD.length) return false;
  let d = 0; for (let i = 0; i < pass.length; i++) d |= pass.charCodeAt(i) ^ env.ADMIN_PASSWORD.charCodeAt(i);
  return d === 0;
}

async function report(req, env) {
  let d; try { d = await req.json(); } catch { return json({ ok: false, err: 'bad json' }, 400); }
  const target = String(d.target || '').slice(0, 80), note = String(d.note || '').trim().slice(0, 500), kind = 'text';
  if (!/^(b:[0-9a-f-]{36}|c-?\d+_-?\d+:\d+|pt:-?[\d.]+,-?[\d.]+)$/.test(target)) return json({ ok: false, err: 'bad input', msg: 'Hlášení nejde přiřadit k místu na mapě.' }, 400);
  if (note.length < 3) return json({ ok: false, err: 'short', msg: 'Napište prosím, co tu nesedí (aspoň pár slov).' }, 400);
  if (env.TURNSTILE_SECRET) {
    const f = new FormData(); f.append('secret', env.TURNSTILE_SECRET); f.append('response', String(d.token || '')); f.append('remoteip', req.headers.get('cf-connecting-ip') || '');
    const r = await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: f })).json();
    if (!r.success) return json({ ok: false, err: 'captcha' }, 403);
  }
  const day = new Date().toISOString().slice(0, 10), ip = req.headers.get('cf-connecting-ip') || 'local';
  const who = await sha(ip + '|' + day + '|' + (env.SALT || 'izo'));
  const dev = await sha(ip + '|dev|' + (env.SALT || 'izo'));
  // limit: 3 hlášení za hodinu z jednoho zařízení (IP)
  const recent = await env.DB.prepare("SELECT COUNT(*) n FROM reports WHERE dev = ? AND created > datetime('now', '-1 hour')").bind(dev).first();
  if (recent && recent.n >= 3) return json({ ok: false, err: 'limit', msg: 'Z tohoto zařízení přišla za poslední hodinu už 3 hlášení. Zkuste to prosím později.' }, 429);
  try {
    await env.DB.prepare('INSERT INTO reports (target, title, kind, note, lon, lat, who, dev) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(target, String(d.title || '').slice(0, 120), kind, note, +d.lon || null, +d.lat || null, who, dev).run();
  } catch (e) {
    if (String(e).includes('UNIQUE')) return json({ ok: false, err: 'dup', msg: 'Tohle místo jste dnes už nahlásili, děkuji.' }, 409);
    throw e;
  }
  return json({ ok: true });
}

// počítadlo akcí: POST /api/u {u: "nazev"} přičte 1 k (dnešek, název). Jen povolené názvy a jen z vlastního webu.
const UDALOSTI = /^(otevreni|karta_budovy|misto|hledani|sdileni|plocha|napoveda|hlaseni|letadlo|pramen|ohre_karta|ohre_simulace|kamzik_(start|hotovo)_[1-9]|kamzik_vse|trasa_[a-z0-9_]{1,30}|osobnost_[a-z0-9_]{1,30}|uzavirky|uzavirka_karta|pocasi|odstavky|odstavka_karta)$/;
async function udalost(req, env) {
  const o = req.headers.get('origin');
  if (o && new URL(o).host !== new URL(req.url).host) return new Response(null, { status: 403 });
  let d; try { d = await req.json(); } catch { return new Response(null, { status: 400 }); }
  const u = String(d?.u || '');
  if (!UDALOSTI.test(u)) return new Response(null, { status: 400 });
  const den = new Date().toISOString().slice(0, 10);
  await env.DB.prepare('INSERT INTO udalosti (den, udalost, pocet) VALUES (?, ?, 1) ON CONFLICT(den, udalost) DO UPDATE SET pocet = pocet + 1').bind(den, u).run();
  return new Response(null, { status: 204 });
}

async function adminUdalosti(req, env) {
  const dni = Math.min(400, Math.max(1, +new URL(req.url).searchParams.get('dni') || 30));
  const r = await env.DB.prepare(`SELECT den, udalost, pocet FROM udalosti WHERE den >= date('now', ?) ORDER BY den DESC, udalost`).bind(`-${dni - 1} days`).all();
  return json({ dni, rows: r.results });
}

// Cloudflare Web Analytics (sekce Návštěvnost): návštěvy po dnech, odkud lidé přišli, zařízení, země za posledních 30 dní.
// Potřebuje CF_ACCOUNT_ID + CF_SITE_TAG (wrangler.toml) a tajný CF_ANALYTICS_TOKEN (jen čtení Account Analytics).
async function adminCf(req, env) { return json(await cfData(env, 30)); }
async function cfData(env, dni) {
  if (!env.CF_ANALYTICS_TOKEN || !env.CF_ACCOUNT_ID || !env.CF_SITE_TAG) return { ok: false, err: 'bez klice' };
  const od = new Date(Date.now() - (dni - 1) * 864e5).toISOString().slice(0, 10);
  const g = (lim, dim, ord) => `rumPageloadEventsAdaptiveGroups(limit:${lim}, filter:{siteTag:$s, date_geq:$d}, orderBy:[${ord}]){ count sum{visits} dimensions{${dim}} }`;
  const query = `query($a:String!,$s:String!,$d:Date!){viewer{accounts(filter:{accountTag:$a}){ dny: ${g(31, 'date', 'date_ASC')} odkud: ${g(8, 'refererHost', 'sum_visits_DESC')} zarizeni: ${g(4, 'deviceType', 'sum_visits_DESC')} zeme: ${g(6, 'countryName', 'sum_visits_DESC')} }}}`;
  const r = await fetch('https://api.cloudflare.com/client/v4/graphql', { method: 'POST', headers: { authorization: `Bearer ${env.CF_ANALYTICS_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { a: env.CF_ACCOUNT_ID, s: env.CF_SITE_TAG, d: od } }) });
  const d = await r.json().catch(() => null);
  const a = d?.data?.viewer?.accounts?.[0];
  if (!a) return { ok: false, err: 'cloudflare', msg: d?.errors?.[0]?.message || `HTTP ${r.status}` };
  const m = (L, k) => L.map((x) => ({ k: x.dimensions[k], visits: x.sum.visits, views: x.count }));
  return { ok: true, dny: m(a.dny, 'date'), odkud: m(a.odkud, 'refererHost'), zarizeni: m(a.zarizeni, 'deviceType'), zeme: m(a.zeme, 'countryName') };
}

// GET /api/souhrn: týdenní souhrn pro pondělní briefing (posledních 7 dní). Chrání ho samostatný klíč REPORT_KEY
// (hlavička x-klic), který umí jen tohle čtení – ne administraci ani hlášení.
async function souhrn(req, env) {
  const k = req.headers.get('x-klic') || '';
  if (!env.REPORT_KEY || k.length !== env.REPORT_KEY.length) return json({ ok: false }, 401);
  let x = 0; for (let i = 0; i < k.length; i++) x |= k.charCodeAt(i) ^ env.REPORT_KEY.charCodeAt(i);
  if (x) return json({ ok: false }, 401);
  const r = await env.DB.prepare(`SELECT udalost, SUM(pocet) n FROM udalosti WHERE den >= date('now', '-6 days') GROUP BY udalost ORDER BY n DESC`).all();
  return json({ ok: true, obdobi: '7 dní', akce: r.results, cloudflare: await cfData(env, 7) });
}

async function adminList(req, env) {
  const u = new URL(req.url), min = Math.max(1, +u.searchParams.get('min') || 1), st = u.searchParams.get('status') || 'nove';
  const groups = await env.DB.prepare(
    `SELECT target, MAX(title) title, COUNT(*) n, MAX(created) last, AVG(lon) lon, AVG(lat) lat, (SELECT note FROM reports r2 WHERE r2.target = reports.target ORDER BY created DESC LIMIT 1) note
     FROM reports WHERE status = ? GROUP BY target HAVING n >= ? ORDER BY n DESC, last DESC LIMIT 500`).bind(st, min).all();
  return json({ groups: groups.results });
}

async function adminDetail(req, env) {
  const t = new URL(req.url).searchParams.get('target') || '';
  const r = await env.DB.prepare('SELECT id, created, kind, note, status FROM reports WHERE target = ? ORDER BY created DESC').bind(t).all();
  return json({ items: r.results });
}

async function adminSet(req, env) {
  const d = await req.json();
  if (!['nove', 'vyreseno', 'zamitnuto'].includes(d.status)) return json({ ok: false }, 400);
  await env.DB.prepare('UPDATE reports SET status = ? WHERE target = ?').bind(d.status, String(d.target || '')).run();
  return json({ ok: true });
}

export default {
  async fetch(req, env, ctx) {
    const p = new URL(req.url).pathname;
    if (p === '/api/flights') return flights({ request: req });
    if (p === '/api/pluhy') return pluhy({ request: req });
    if (p === '/api/ohre') return ohre({ request: req });
    if (p === '/api/vystrahy') return vystrahy();
    if (p === '/api/odstavky') return odstavky({ waitUntil: (x) => ctx?.waitUntil(x) });   // odstávky elektřiny (ČEZ) a vody (Vodakva)
    if (p === '/api/ndic' && req.method === 'POST') return ndicPrijem(req, env);   // NDIC HTTP PUSH (DATEX II), Basic Auth NDIC_USER/NDIC_PASS
    if (p === '/api/uzavirky') return uzavirky(req, env);
    if (p === '/api/report' && req.method === 'POST') return report(req, env);
    if (p === '/api/u' && req.method === 'POST') return udalost(req, env);
    if (p === '/api/souhrn') return souhrn(req, env);
    if (p.startsWith('/api/admin/') || p === '/admin' || p === '/admin.html') {
      if (!isAdmin(req, env)) return new Response('Přihlášení do administrace', { status: 401, headers: { 'www-authenticate': 'Basic realm="izomapa admin", charset="UTF-8"' } });
      if (p === '/api/admin/list') return adminList(req, env);
      if (p === '/api/admin/detail') return adminDetail(req, env);
      if (p === '/api/admin/udalosti') return adminUdalosti(req, env);
      if (p === '/api/admin/cf') return adminCf(req, env);
      if (p === '/api/admin/status' && req.method === 'POST') return adminSet(req, env);
      if (p === '/admin' || p === '/admin.html') return env.ASSETS.fetch(req);   // assets podávají admin.html na /admin
    }
    return env.ASSETS.fetch(req);
  },
};
