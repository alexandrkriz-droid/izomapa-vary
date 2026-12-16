// Doplněk „Uzavírky a dopravní události“: živé uzavírky z NDIC (JSDI, ŘSD) přes /api/uzavirky (functions/api/ndic.js).
// Vrstva se zapíná ve Vrstvách (výchozí vypnuto), obnova po pár minutách. Úsek se přichytí na silnice mapy (hledání cesty
// po silničním grafu mezi body z NDIC), jinak rovná čára. Úplná uzavírka červenobíle se zábranami na koncích, částečná
// oranžově čárkovaně, nehoda pulzující značka, jiná událost žlutá značka. Z dálky i značka uprostřed úseku.
// Podmínky ŘSD: popis se ukazuje DOSLOVA a karta nese větu „Zdrojem digitalizovaných informací o silničním provozu je NDIC“.
(() => {
  const ID = 'uzavirky';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BARVA = { uplna: [217, 52, 43], castecna: [255, 138, 42], nehoda: [224, 36, 94], jine: [242, 198, 109] };
  const ZDROJ = 'Zdrojem digitalizovaných informací o silničním provozu je NDIC.';
  const VYHRADA = 'ŘSD neodpovídá za úplnost a přesnost údajů.';
  const TRIDA_VAHA = { motorway: 1, trunk: 1, primary: 1, secondary: 1, tertiary: 1.1, unclassified: 1.3, residential: 1.3, living_street: 1.6, service: 3 };

  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  // ---------- silniční graf z načtených čtverců (vrcholy po 0,5 m, švy čtverců se spojí stejným klíčem) ----------
  let G = null, gN = -1;
  function graf(roads) {
    if (G && gN === roads.length) return G;
    const id = new Map(), X = [], Y = [], IM = [], adj = [], W = [];
    const uzel = (w, p) => {
      const k = Math.round(w[0] * 2) + ',' + Math.round(w[1] * 2);
      let i = id.get(k);
      if (i === undefined) { i = X.length; id.set(k, i); X.push(w[0]); Y.push(w[1]); IM.push([p[0], p[1]]); adj.push([]); W.push(9); }
      return i;
    };
    for (const r of roads) {
      const f = TRIDA_VAHA[r.c] ?? 1.5;
      let a = uzel(r.w[0], r.p[0]); W[a] = Math.min(W[a], f);
      for (let j = 1; j < r.w.length; j++) {
        const b = uzel(r.w[j], r.p[j]); W[b] = Math.min(W[b], f);
        if (a !== b) { const d = Math.hypot(X[a] - X[b], Y[a] - Y[b]) * f; adj[a].push(b, d); adj[b].push(a, d); }
        a = b;
      }
    }
    // mřížka pro hledání nejbližšího vrcholu
    const C = 50, mriz = new Map();
    for (let i = 0; i < X.length; i++) { const k = Math.floor(X[i] / C) + ',' + Math.floor(Y[i] / C); if (!mriz.has(k)) mriz.set(k, []); mriz.get(k).push(i); }
    G = { X, Y, IM, adj, C, mriz, W }; gN = roads.length;
    return G;
  }
  function nejblizsi(g, x, y, max = 35) {
    let best = -1, bd = max;
    const cx = Math.floor(x / g.C), cy = Math.floor(y / g.C);
    const R = Math.ceil(max / g.C);
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) for (const v of g.mriz.get((cx + i) + ',' + (cy + j)) || []) {
      const d = Math.hypot(g.X[v] - x, g.Y[v] - y); if (d < bd) { bd = d; best = v; }
    }
    return best;
  }
  function cesta(g, s, t, limit) {                       // Dijkstra s binární haldou, končí za limitem
    const dist = new Map([[s, 0]]), prev = new Map(), H = [[0, s]];
    const push = (e) => { H.push(e); let i = H.length - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } };
    const pop = () => { const top = H[0], last = H.pop(); if (H.length) { H[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < H.length && H[l][0] < H[m][0]) m = l; if (r < H.length && H[r][0] < H[m][0]) m = r; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } } return top; };
    while (H.length) {
      const [d, u] = pop();
      if (d > (dist.get(u) ?? Infinity)) continue;
      if (u === t) break;
      if (d > limit) return null;
      const a = g.adj[u];
      for (let k = 0; k < a.length; k += 2) { const v = a[k], nd = d + a[k + 1]; if (nd < (dist.get(v) ?? Infinity)) { dist.set(v, nd); prev.set(v, u); push([nd, v]); } }
    }
    if (!dist.has(t)) return null;
    const out = [t]; let u = t; while (u !== s) { u = prev.get(u); out.push(u); }
    return out.reverse();
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID) || {};
      const URL_API = D.api || '/api/uzavirky', OBNOVA = Math.max(1, D.obnova_min || 5) * 60e3;
      let on = false, polozky = [], vybrana = null, kresleno = [], casovac = null, pocitano = false, rn = -1, stav = null, hlasit = false;

      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-uzavirky"> Uzavírky a dopravní události';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => {
          on = e.target.checked;
          clearInterval(casovac); casovac = null;
          if (on) {
            hlasit = true; nacti(); casovac = setInterval(nacti, OBNOVA);
            if (!pocitano) { pocitano = true; api.udalost?.('uzavirky'); }
          } else vybrana = null;
        });
      }

      // body NDIC [lat, lon, …] -> úsek po silnicích (obrázek) nebo rovně
      // území mapy = sjednocení čtverců (cam.grounds); čáry z NDIC často pokračují daleko za okraj, ořízneme je
      const CAM = api.getCam?.() || {};
      const uvnitr = (x, y) => !CAM.grounds || CAM.grounds.some((g) => Math.abs(x - g.cx) <= CAM.half && Math.abs(y - g.cy) <= CAM.half);
      function hrana(a, b) {                              // bod na okraji mapy mezi a (uvnitř) a b (venku)
        let lo = 0, hi = 1;
        for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (uvnitr(a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m)) lo = m; else hi = m; }
        return [a[0] + (b[0] - a[0]) * lo, a[1] + (b[1] - a[1]) * lo];
      }
      function orez(body) {                               // -> kusy čáry uvnitř mapy (dlouhé úseky se nejdřív rozdělí po ~40 m)
        const jemne = [body[0]];
        for (let i = 1; i < body.length; i++) {
          const [ax, ay] = body[i - 1], [bx, by] = body[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 40));
          for (let k = 1; k <= n; k++) jemne.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
        }
        const kusy = []; let cur = uvnitr(...jemne[0]) ? [jemne[0]] : null;
        for (let i = 1; i < jemne.length; i++) {
          const a = jemne[i - 1], b = jemne[i], ib = uvnitr(...b);
          if (cur && ib) cur.push(b);
          else if (cur && !ib) { cur.push(hrana(a, b)); kusy.push(cur); cur = null; }
          else if (!cur && ib) cur = [hrana(b, a), b];
        }
        if (cur) kusy.push(cur);
        // zpátky na původní body (pro přichycení na silnice), jen začátek a konec kusu zůstanou na okraji
        return kusy.filter((k) => k.length > 1).map((k) => {
          const out = [k[0]];
          for (const q of body) if (uvnitr(...q) && Math.hypot(q[0] - k[0][0], q[1] - k[0][1]) > 1 && Math.hypot(q[0] - k[k.length - 1][0], q[1] - k[k.length - 1][1]) > 1
            && k.some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < 1)) out.push(q);
          out.push(k[k.length - 1]);
          out.zac = Math.hypot(k[0][0] - body[0][0], k[0][1] - body[0][1]) > 1;                                  // začíná na okraji mapy
          out.kon = Math.hypot(k[k.length - 1][0] - body[body.length - 1][0], k[k.length - 1][1] - body[body.length - 1][1]) > 1;   // končí na okraji
          return out;
        });
      }
      function useky(c) {                                 // jedna čára z NDIC -> 0…n úseků uvnitř mapy
        const body = []; for (let i = 0; i + 1 < c.length; i += 2) body.push(api.latLonToWorld(c[i], c[i + 1]));
        if (body.length < 2) return body.length && uvnitr(...body[0]) ? [usek(body, false)] : [];
        const husta = body.length > 24;
        return orez(body).map((k) => usek(k, husta));
      }
      const uOkraje = (x, y) => uvnitr(x, y) && [[60, 0], [-60, 0], [0, 60], [0, -60]].some(([dx, dy]) => !uvnitr(x + dx, y + dy));
      function okrajovy(g, x, y) {                        // vrchol silnice u okraje mapy nejblíž bodu, kde čára NDIC mapu opouští (přednost hlavním silnicím)
        let best = -1, bs = Infinity;
        for (let i = 0; i < g.X.length; i++) {
          const d = Math.hypot(g.X[i] - x, g.Y[i] - y);
          if (d > 1500 || !uOkraje(g.X[i], g.Y[i])) continue;
          const sc = (d + 50) * (g.W[i] <= 1 ? 1 : 3);   // silnice I.–III. třídy a dálnice napřed
          if (sc < bs) { bs = sc; best = i; }
        }
        return best;
      }
      function usek(body, husta) {
        const rovne = () => body.map(([x, y]) => api.toImg(x, y, api.gz(x, y) + 0.5));
        if (body.length < 2) return { pts: rovne(), bod: true };
        if (husta) return { pts: rovne() };                // hustá čára z NDIC: kreslit, jak je
        const g = graf(api.getRoads());
        if (!g.X.length) return { pts: rovne() };
        const out = [];
        for (let i = 1; i < body.length; i++) {
          const [ax, ay] = body[i - 1], [bx, by] = body[i];
          const s = i === 1 && body.zac ? okrajovy(g, ax, ay) : (nejblizsi(g, ax, ay) >= 0 ? nejblizsi(g, ax, ay) : nejblizsi(g, ax, ay, 150));
          const t = i === body.length - 1 && body.kon ? okrajovy(g, bx, by) : (nejblizsi(g, bx, by) >= 0 ? nejblizsi(g, bx, by) : nejblizsi(g, bx, by, 150));
          const p = s >= 0 && t >= 0 && s !== t ? cesta(g, s, t, Math.hypot(g.X[t] - g.X[s], g.Y[t] - g.Y[s]) * 2.5 + 300) : null;
          const seg = p ? p.map((v) => g.IM[v]) : [api.toImg(ax, ay, api.gz(ax, ay) + 0.5), api.toImg(bx, by, api.gz(bx, by) + 0.5)];
          if (out.length) seg.shift();
          out.push(...seg);
        }
        return { pts: out };
      }
      function pripravit() {
        rn = api.getRoads().length;
        for (const it of polozky) {
          it.useky = it.cary.flatMap(useky);
          // značka v půlce nejdelšího úseku
          let best = null, bl = -1;
          for (const u of it.useky) {
            let l = 0; for (let i = 1; i < u.pts.length; i++) l += Math.hypot(u.pts[i][0] - u.pts[i - 1][0], u.pts[i][1] - u.pts[i - 1][1]);
            if (l > bl) { bl = l; best = u; }
          }
          it.delka = bl;
          if (!best || !best.pts.length) { it.znacka = null; continue; }
          let pul = bl / 2, z = best.pts[0];
          for (let i = 1; i < best.pts.length; i++) {
            const d = Math.hypot(best.pts[i][0] - best.pts[i - 1][0], best.pts[i][1] - best.pts[i - 1][1]);
            if (pul <= d) { const t = d ? pul / d : 0; z = [best.pts[i - 1][0] + (best.pts[i][0] - best.pts[i - 1][0]) * t, best.pts[i - 1][1] + (best.pts[i][1] - best.pts[i - 1][1]) * t]; break; }
            pul -= d; z = best.pts[i];
          }
          it.znacka = z;
        }
      }
      async function nacti() {
        try {
          const r = await fetch(URL_API, { cache: 'no-cache' });
          if (!r.ok) throw new Error(r.status);
          const j = await r.json(), now = Date.now();
          stav = j.stav;
          polozky = (j.udalosti || []).filter((u) => (!u.do || Date.parse(u.do) > now) && (!u.od || Date.parse(u.od) < now + 3 * 864e5) && u.cary?.length);
          if (vybrana) vybrana = polozky.find((u) => u.id === vybrana.id) || null;
          pripravit();
          polozky = polozky.filter((it) => it.useky.length);   // celé mimo mapu: neukazovat
          if (hlasit) { hlasit = false; if (on && !polozky.length) prazdno(); }   // po zapnutí vrstvy: nic se neděje -> okénko
        } catch (e) { console.warn('Uzavírky: data teď nejdou načíst', e); }
      }
      offs.push(() => clearInterval(casovac));
      api.onChunkLoaded?.(() => { if (on && polozky.length && api.getRoads().length !== rn) pripravit(); });

      const datum = (s) => { if (!s) return null; const d = new Date(s); return Number.isNaN(+d) ? s : d.toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
      function prazdno() {                                // okénko „nic tu teď není“ (karta mapy, zavírá se křížkem)
        if (!$('card')) return;
        vybrana = null;
        $('cardTitle').textContent = 'Uzavírky a dopravní události';
        $('cardText').textContent = 'Na území mapy teď není žádná uzavírka, omezení ani nehoda a žádná uzavírka nezačne v příštích 3 dnech.';
        $('cardText').hidden = false;
        $('cardDl').innerHTML = stav ? `<dt>Aktualizováno</dt><dd>${esc(datum(stav))}</dd>` : '';
        $('cardLinks').innerHTML = `<small>${esc(ZDROJ)}</small> <a href="https://dopravniinfo.gov.cz/" target="_blank" rel="noopener">dopravniinfo.gov.cz</a>`;
        $('card').hidden = false;
      }
      function karta(it) {
        if (!$('card')) return;
        vybrana = it;
        api.udalost?.('uzavirka_karta');
        $('cardTitle').textContent = it.nazev ? `${it.typ}: ${it.nazev}` : it.typ;
        $('cardText').textContent = it.popis || ''; $('cardText').hidden = !it.popis;   // doslova z NDIC
        const od = datum(it.od), doo = it.do ? datum(it.do) : 'neurčeno';
        const rows = [['Od', od], ['Do', doo], ['Aktualizováno', stav ? datum(stav) : null]].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        $('cardLinks').innerHTML = `<small>${esc(ZDROJ)} ${esc(VYHRADA)}</small> <a href="https://dopravniinfo.gov.cz/" target="_blank" rel="noopener">dopravniinfo.gov.cz</a>`;
        $('card').hidden = false;
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [it, pts, r] of kresleno) {
          if (pts.length === 1) { const d = Math.hypot(e.screenX - pts[0][0], e.screenY - pts[0][1]) - r; if (d < bd) { bd = d; best = it; } continue; }
          for (let i = 1; i < pts.length; i++) { const d = segDist(e.screenX, e.screenY, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]); if (d < bd) { bd = d; best = it; } }
        }
        if (best && bd < 10) { karta(best); return true; }
        return false;
      }, { priority: 5 }));

      function zabrana(ctx, x, y, k) {                    // malá červenobílá zábrana na konci úplné uzavírky
        const w = 13 * k, h = 4 * k;
        ctx.fillStyle = '#16191f'; ctx.fillRect(Math.round(x - w / 2), Math.round(y - h * 2), Math.round(w), Math.round(h));
        for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#fff' : 'rgb(217,52,43)'; ctx.fillRect(Math.round(x - w / 2 + k + i * (w - 2 * k) / 4), Math.round(y - h * 2 + k), Math.ceil((w - 2 * k) / 4), Math.round(h - 2 * k)); }
        ctx.fillStyle = '#16191f'; ctx.fillRect(Math.round(x - w / 2 + k), Math.round(y - h), Math.round(k), Math.round(h)); ctx.fillRect(Math.round(x + w / 2 - 2 * k), Math.round(y - h), Math.round(k), Math.round(h));
      }
      function znacka(ctx, x, y, druh, r, t) {
        const [R, G_, B] = BARVA[druh];
        if (druh === 'nehoda') { const p = (t * 1.2) % 1; ctx.beginPath(); ctx.arc(x, y, r + p * r * 1.6, 0, Math.PI * 2); ctx.strokeStyle = `rgba(${R},${G_},${B},${1 - p})`; ctx.lineWidth = 3; ctx.stroke(); }
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = `rgb(${R},${G_},${B})`; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(20,24,28,0.9)'; ctx.stroke();
        ctx.fillStyle = '#fff';
        if (druh === 'uplna') ctx.fillRect(Math.round(x - r * 0.6), Math.round(y - r * 0.18), Math.round(r * 1.2), Math.max(2, Math.round(r * 0.36)));
        else { ctx.font = `bold ${Math.round(r * 1.3)}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = druh === 'jine' ? '#16191f' : '#fff'; ctx.fillText('!', x, y + 1); }
      }

      offs.push(api.onFrame((ctx, view, t) => {
        kresleno = [];
        if (!on || !polozky.length) return;
        if ($('card')?.hidden) vybrana = null;
        const w = Math.max(4, Math.min(12, Math.round(7 * view.sx * 1.2))), k = Math.max(1, Math.min(3, Math.round(view.sx * 2.5)));
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
        for (const it of polozky) {
          if (it.druh === 'nehoda' || it.druh === 'jine') continue;
          const [R, G_, B] = BARVA[it.druh], a = vybrana && vybrana !== it ? 0.45 : 1;
          for (const u of it.useky || []) {
            if (u.pts.length < 2) continue;
            const s = u.pts.map(([x, y]) => view.toScreen(x, y));
            kresleno.push([it, s, 0]);
            ctx.beginPath(); s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            ctx.setLineDash([]); ctx.lineWidth = w + 4; ctx.strokeStyle = `rgba(255,255,255,${0.7 * a})`; ctx.stroke();
            if (it.druh === 'uplna') {
              ctx.lineWidth = w; ctx.strokeStyle = `rgba(${R},${G_},${B},${a})`; ctx.stroke();
              ctx.setLineDash([w * 1.3, w * 1.3]); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = w * 0.55; ctx.stroke();
              ctx.setLineDash([]);
              if (view.sx > 0.35) for (const [x, y] of [s[0], s[s.length - 1]]) zabrana(ctx, x, y, k);
            } else {
              ctx.setLineDash([w * 1.6, w * 1.1]); ctx.lineDashOffset = -t * w * 2;
              ctx.lineWidth = w; ctx.strokeStyle = `rgba(${R},${G_},${B},${a})`; ctx.stroke();
              ctx.setLineDash([]);
            }
          }
        }
        // značky: nehody a jiné události vždy, uzavírky z dálky nebo u krátkého úseku
        for (const it of polozky) {
          if (!it.znacka) continue;
          const bod = it.druh === 'nehoda' || it.druh === 'jine';
          if (!bod && view.sx > 0.35 && it.delka * view.sx > 40) continue;
          const [x, y] = view.toScreen(it.znacka[0], it.znacka[1]);
          if (!view.vis(it.znacka[0], it.znacka[1])) continue;
          const r = 6 + k * 2;
          znacka(ctx, x, y, it.druh, r, t);
          kresleno.push([it, [[x, y]], r]);
        }
        ctx.restore();
      }, { layer: 'top', priority: 3 }));

    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
