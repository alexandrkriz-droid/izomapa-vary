// Doplněk „Živá Ohře“: živý vodní stav, průtok a teplota vody z otevřených dat ČHMÚ (přes /api/ohre, obnova po 10 min).
// U každé stanice pixelová vodočetná lať: výška vody v lati podle stavu, barva podle stupně (sucho / běžný / 1.–3. SPA).
// Kliknutím karta se stavem, trendem, grafem posledních 24 h a předpovědí ČHMÚ. Při povodňovém stupni se tok
// v mapě rozsvítí barvou stupně. V kartě jde stupeň nasimulovat (ukázka, jak by mapa vypadala při povodni).
(() => {
  const ID = 'ohre';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cis = (v, d = 0) => (v == null ? '–' : Number(v).toLocaleString('cs-CZ', { minimumFractionDigits: d, maximumFractionDigits: d }));
  const STUPNE = {
    sucho: { rgb: [196, 150, 64], txt: 'sucho (stav pod hranicí sucha)' },
    0: { rgb: [74, 150, 214], txt: 'běžný stav' },
    1: { rgb: [236, 200, 48], txt: '1. stupeň povodňové aktivity – bdělost' },
    2: { rgb: [238, 130, 36], txt: '2. stupeň povodňové aktivity – pohotovost' },
    3: { rgb: [222, 52, 44], txt: '3. stupeň povodňové aktivity – ohrožení' },
    nic: { rgb: [130, 138, 146], txt: 'data ČHMÚ teď nejsou k dispozici' },
  };
  const posledni = (r) => (r && r.length ? r[r.length - 1] : null);

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.stanice?.length) return;
      const S = D.stanice.map((s) => ({ ...s, data: null, sim: null }));
      let on = true, drawn = [], otevrena = null;

      // --- rozliv podle oficiálních záplavových území (Q5/Q20/Q100, VÚV TGM) ---
      // Plocha se rozdělí na buňky 3 × 3 m; nakreslí se jen buňky, kde je zem v mapě vidět (ne pod domem,
      // stromem ani za nimi), takže voda obtéká domy. Kontrola zakrytí je drahá, proto se počítá po blocích
      // 80 × 80 m jen v tom, co je na obrazovce, s časovým limitem na snímek: voda se postupně „rozlévá“.
      const ZAPL = { q5: 'pětiletá voda (Q5)', q20: 'dvacetiletá voda (Q20)', q100: 'stoletá voda (Q100)' };
      const C = D.zaplavy?.c || 3, BL = 80, BSC = 4;                                           // buňka m, blok m, zmenšení obrázku bloku
      const zaplCache = {};
      let zaplava = null;
      function pripravZaplavu(key) {                                            // jen rychlé: buňky do bloků
        if (zaplCache[key]) return zaplCache[key];
        const bloky = new Map();
        for (const R of D.zaplavy?.urovne?.[key] || []) {                       // řádek: [j, i0, i1, i0, i1 …], buňky už bez lesa
          const y = (R[0] + 0.5) * C;
          for (let k = 1; k + 1 < R.length; k += 2) {
            for (let i = R[k]; i <= R[k + 1]; i++) {
              const x = (i + 0.5) * C;
              const id = Math.floor(x / BL) + ',' + Math.floor(y / BL);
              let b = bloky.get(id);
              if (!b) bloky.set(id, (b = { xy: [], F: null, cv: null, ib: [1e9, 1e9, -1e9, -1e9] }));
              b.xy.push(x, y);
              const [u, v] = api.toImg(x, y, api.gz(x, y)), ib = b.ib;
              if (u < ib[0]) ib[0] = u; if (v < ib[1]) ib[1] = v; if (u > ib[2]) ib[2] = u; if (v > ib[3]) ib[3] = v;
            }
          }
        }
        return (zaplCache[key] = { bloky: [...bloky.values()], hotovo: 0 });
      }
      function spocitejBlok(b) {                                                // drahé: zakrytí + obrázek bloku
        const out = [], h = C / 2 + 0.15;
        for (let i = 0; i < b.xy.length; i += 2) {
          const x = b.xy[i], y = b.xy[i + 1], z = api.gz(x, y) + 0.2;
          if (api.isHidden(x, y, z)) continue;
          const a = api.toImg(x - h, y - h, z), c = api.toImg(x + h, y - h, z), d = api.toImg(x + h, y + h, z), e = api.toImg(x - h, y + h, z);
          out.push(a[0], a[1], c[0], c[1], d[0], d[1], e[0], e[1]);
        }
        b.F = new Float32Array(out); b.xy = null;
        if (!b.F.length) return;
        const [ix0, iy0, ix1, iy1] = b.ib, p = 12;
        const cv = document.createElement('canvas');
        cv.width = Math.ceil((ix1 - ix0 + 2 * p) / BSC); cv.height = Math.ceil((iy1 - iy0 + 2 * p) / BSC);
        const g = cv.getContext('2d'); g.fillStyle = 'rgb(56,124,204)'; g.beginPath();
        const F = b.F;
        for (let i = 0; i < F.length; i += 8) {
          for (let k = 0; k < 8; k += 2) { const u = (F[i + k] - ix0 + p) / BSC, v = (F[i + k + 1] - iy0 + p) / BSC; k ? g.lineTo(u, v) : g.moveTo(u, v); }
          g.closePath();
        }
        g.fill();
        b.cv = cv; b.o = [ix0 - p, iy0 - p];
      }
      function kresliZaplavu(ctx, view, t) {
        const Z = pripravZaplavu(zaplava), t0 = performance.now();
        const vid = (b) => view.vis((b.ib[0] + b.ib[2]) / 2, (b.ib[1] + b.ib[3]) / 2, Math.max(b.ib[2] - b.ib[0], b.ib[3] - b.ib[1]) / 2 + 20);
        for (const b of Z.bloky) {                                              // nejdřív bloky na obrazovce, do 8 ms
          if (b.F || !vid(b)) continue;
          spocitejBlok(b); Z.hotovo++;
          if (performance.now() - t0 > 8) break;
        }
        ctx.save(); ctx.globalAlpha = 0.5 + 0.08 * Math.sin(t * 1.6);
        const zblizka = view.sx * BSC > 2.5;
        if (zblizka) { ctx.fillStyle = 'rgb(56,124,204)'; ctx.beginPath(); }
        else ctx.imageSmoothingEnabled = true;
        for (const b of Z.bloky) {
          if (!b.F || !b.F.length || !vid(b)) continue;
          if (zblizka) {
            const F = b.F;
            for (let i = 0; i < F.length; i += 8) {
              for (let k = 0; k < 8; k += 2) { const [u, v] = view.toScreen(F[i + k], F[i + k + 1]); k ? ctx.lineTo(u, v) : ctx.moveTo(u, v); }
              ctx.closePath();
            }
          } else {
            const [sx, sy] = view.toScreen(b.o[0], b.o[1]);
            ctx.drawImage(b.cv, sx, sy, b.cv.width * BSC * view.sx, b.cv.height * BSC * view.sx);
          }
        }
        if (zblizka) ctx.fill();
        ctx.restore();
        if (Z.hotovo < Z.bloky.length) api.requestRedraw?.();
      }

      const stupen = (s) => {
        if (s.sim != null) return s.sim;
        const h = posledni(s.data?.H)?.[1];
        if (h == null) return 'nic';
        const spa = s.spa_cm || [];
        for (let i = 2; i >= 0; i--) if (spa[i] != null && h >= spa[i]) return i + 1;
        if (s.sucho_cm != null && h <= s.sucho_cm) return 'sucho';
        return 0;
      };
      const trend = (s) => {                                            // cm za hodinu z poslední hodiny
        const H = s.data?.H; if (!H || H.length < 2) return null;
        const [t1, v1] = H[H.length - 1], p = H.filter(([t]) => t <= t1 - 55 * 60e3).pop();
        return p ? (v1 - p[1]) / ((t1 - p[0]) / 3600e3) : null;
      };

      async function nacti() {
        try {
          const r = await fetch(`${D.api}?st=${S.map((s) => s.id).join(',')}`, { cache: 'no-store' });
          if (!r.ok) throw 0;
          const j = await r.json();
          for (const s of S) if (j.stanice?.[s.id]) s.data = j.stanice[s.id];
          if (otevrena) karta(otevrena);
        } catch { /* stará data zůstávají; bez dat šedá lať */ }
      }
      nacti();
      const tm = setInterval(nacti, Math.max(5, D.obnova_min || 10) * 60e3);
      offs.push(() => clearInterval(tm));

      // přepínač v menu Vrstvy
      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-ohre" checked> Živá Ohře';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => { on = e.target.checked; });
      }

      function graf(s) {                                                // SVG: 24 h vodního stavu + předpověď, čáry stupňů
        const H = s.data?.H || [], F = (s.data?.H_F || []).filter(([t]) => !H.length || t > H[H.length - 1][0]).slice(0, 48 / 1);
        if (H.length < 2) return '';
        const all = [...H, ...F], spa = (s.spa_cm || []).filter((v) => v != null);
        const t0 = all[0][0], t1 = all[all.length - 1][0];
        const vs = all.map(([, v]) => v), lo = Math.min(...vs, s.sucho_cm ?? Infinity) - 10;
        const hi = Math.max(...vs, spa.length ? Math.min(spa[0], Math.max(...vs) * 1.6) : -Infinity) + 10;
        const W = 260, Hh = 90, X = (t) => ((t - t0) / Math.max(1, t1 - t0)) * W, Y = (v) => Hh - ((v - lo) / Math.max(1, hi - lo)) * Hh;
        const line = (P) => P.map(([t, v], i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join('');
        const hran = spa.map((v, i) => (v <= hi ? `<line x1="0" x2="${W}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="rgb(${STUPNE[i + 1].rgb})" stroke-dasharray="3 3"/>` : '')).join('');
        const ted = X(H[H.length - 1][0]).toFixed(1);
        return `<svg viewBox="0 0 ${W} ${Hh + 14}" width="100%" style="display:block;margin:6px 0" role="img" aria-label="Vodní stav za 24 hodin a předpověď">
          <rect width="${W}" height="${Hh}" fill="rgba(74,150,214,0.08)"/>${hran}
          <path d="${line(H)}" fill="none" stroke="#2f7fc4" stroke-width="2"/>
          ${F.length ? `<path d="${line([H[H.length - 1], ...F])}" fill="none" stroke="#2f7fc4" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>` : ''}
          <line x1="${ted}" x2="${ted}" y1="0" y2="${Hh}" stroke="#555" stroke-width="0.6"/>
          <text x="2" y="${Hh + 11}" font-size="9" fill="#666">−24 h</text><text x="${ted}" y="${Hh + 11}" font-size="9" fill="#666" text-anchor="middle">teď</text>
          ${F.length ? `<text x="${W - 2}" y="${Hh + 11}" font-size="9" fill="#666" text-anchor="end">předpověď</text>` : ''}</svg>`;
      }

      // simulovaný stupeň: stav a průtok uprostřed pásma stupně podle hranic ČHMÚ (u 3. stupně kus nad hranicí), voda stoupá
      const simHodnoty = (s) => {
        const i = s.sim - 1, H = s.spa_cm || [], Q = s.spa_q || [];
        if (!(s.sim >= 1) || H[i] == null) return null;
        const mez = (A) => (A[i] == null ? null : A[i + 1] != null ? (A[i] + A[i + 1]) / 2 : A[i] + (A[i] - (A[i - 1] ?? A[i] * 0.85)) / 2);
        return { h: Math.round(mez(H)), q: mez(Q), tr: 4 * s.sim };
      };
      function karta(s) {
        window.Izomapa?.udalost?.('ohre_karta');
        if (!$('card')) return;
        otevrena = s;
        const st = stupen(s), h = posledni(s.data?.H), q = posledni(s.data?.Q), th = posledni(s.data?.TH), tr = trend(s);
        const trTxt = tr == null ? '' : Math.abs(tr) < 0.5 ? ', drží se' : tr > 0 ? `, stoupá ${cis(tr)} cm/h` : `, klesá ${cis(-tr)} cm/h`;
        $('cardTitle').textContent = `${s.tok} – ${s.nazev}`;
        $('cardText').textContent = zaplava ? `Rozliv: modrá plocha je oficiální záplavové území – ${ZAPL[zaplava]} na všech tocích v mapě. Ukazuje, kam by voda dosáhla; skutečná data jsou níž.`
          : s.sim != null ? `Simulace: takhle by mapa vypadala při stavu „${STUPNE[st].txt}“. Stav a průtok jsou odhad pro tento stupeň podle hranic ČHMÚ, skutečné měření je níž.` : `Stav: ${STUPNE[st].txt}.`;
        $('cardText').hidden = false;
        const spa = (s.spa_cm || []).filter((v) => v != null);
        const sh = simHodnoty(s);
        const rows = [
          ...(sh ? [['Vodní stav (simulace)', `${cis(sh.h)} cm, stoupá ${cis(sh.tr)} cm/h`], ['Průtok (simulace)', sh.q != null ? `${cis(sh.q, 0)} m³/s` : 'stanice nemá hranice průtoku']] : []),
          [sh ? 'Skutečný stav' : 'Vodní stav', h ? `${cis(h[1])} cm${trTxt}` : null],
          [sh ? 'Skutečný průtok' : 'Průtok', q ? `${cis(q[1], 1)} m³/s` : null],
          ['Teplota vody', th ? `${cis(th[1], 1)} °C` : null],
          ['Povodňové stupně', spa.length ? spa.map((v) => `${v}`).join(' / ') + ' cm' : 'stanice je nemá'],
          ['Měřeno', h ? new Date(h[0]).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'data nejsou k dispozici'],
        ].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('') + (h ? `<dt>24 h</dt><dd>${graf(s)}</dd>` : '');
        const sim = spa.length ? `<span style="display:block;margin:6px 0 2px">Simulace povodně:</span>` +
          [['vyp', null], ['1.', 1], ['2.', 2], ['3.', 3]].map(([t, v]) => `<button type="button" data-ohre-sim="${v ?? ''}"${s.sim === v ? ' aria-pressed="true" style="font-weight:bold"' : ''}>${t}</button>`).join(' ') : '';
        const zap = D.zaplavy?.urovne ? `<span style="display:block;margin:6px 0 2px">Rozliv povodně (záplavové území):</span>` +
          [['vyp', ''], ['5letá', 'q5'], ['20letá', 'q20'], ['100letá', 'q100']].map(([t, v]) => `<button type="button" data-ohre-zapl="${v}"${(zaplava || '') === v ? ' aria-pressed="true" style="font-weight:bold"' : ''}>${t}</button>`).join(' ') : '';
        $('cardLinks').innerHTML = `${sim}${zap}<a href="https://opendata.chmi.cz/hydrology/now/" target="_blank" rel="noopener" style="display:block;margin-top:6px">Zdroj: ČHMÚ, otevřená data</a>` +
          (D.zaplavy ? `<a href="${esc(D.zaplavy.odkaz || 'https://heis.vuv.cz/')}" target="_blank" rel="noopener" style="display:block">Záplavová území: VÚV TGM, ISVS Voda</a>` : '');
        $('cardLinks').querySelectorAll('[data-ohre-sim]').forEach((b) => b.addEventListener('click', (e) => {
          e.stopPropagation(); const v = b.dataset.ohreSim; s.sim = v === '' ? null : Number(v); if (s.sim) window.Izomapa?.udalost?.('ohre_simulace'); karta(s);
        }));
        $('cardLinks').querySelectorAll('[data-ohre-zapl]').forEach((b) => b.addEventListener('click', (e) => {
          e.stopPropagation(); zaplava = b.dataset.ohreZapl || null; karta(s);
        }));
        $('card').hidden = false;
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [x, y, s] of drawn) { const d = Math.hypot(x - e.screenX, y - e.screenY); if (d < bd) { bd = d; best = s; } }
        if (best && bd < 18) { karta(best); return true; }
        return false;
      }, { priority: 5 }));

      offs.push(api.onFrame((ctx, view, t) => {
        drawn = [];
        if (!on) return;
        // 0) rozliv podle záplavového území
        if (zaplava) kresliZaplavu(ctx, view, t);
        // 1) rozsvícený tok při povodňovém stupni
        for (const s of S) {
          const st = stupen(s); if (!(st >= 1)) continue;
          const lines = D.reky?.[s.reka_osm] || [], rgb = STUPNE[st].rgb, a = 0.35 + 0.25 * Math.sin(t * (1.5 + st));
          const w = Math.max(5, Math.min(70, (70 + 15 * st) * view.sx));   // zhruba šířka koryta, při vyšším stupni o kus širší
          ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          for (const L of lines) {
            ctx.beginPath(); L.forEach(([x, y], i) => { const [sx, sy] = view.toScreen(x, y); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
            ctx.lineWidth = w * 1.8; ctx.strokeStyle = `rgba(${rgb.join(',')},${(a * 0.35).toFixed(2)})`; ctx.stroke();   // záře okolo
            ctx.lineWidth = w; ctx.strokeStyle = `rgba(${rgb.join(',')},${a.toFixed(2)})`; ctx.stroke();
          }
          ctx.restore();
        }
        // 2) vodočetné latě
        if (view.sx < 0.15) return;
        const k = Math.max(1, Math.min(3, Math.round(view.sx * 1.6)));
        ctx.imageSmoothingEnabled = false;
        for (const s of S) {
          if (!view.vis(s.img[0], s.img[1], 80)) continue;
          const [sx, sy] = view.toScreen(s.img[0], s.img[1]);
          const st = stupen(s), rgb = STUPNE[st].rgb, h = posledni(s.data?.H)?.[1];
          const spa = (s.spa_cm || []).filter((v) => v != null), top = spa.length ? spa[spa.length - 1] * 1.15 : Math.max(60, (h || 0) * 2.5);
          let lvl = h == null ? 0 : Math.max(0.06, Math.min(1, h / top));
          if (s.sim != null) lvl = s.sim === 0 ? 0.25 : Math.min(1, (spa[s.sim - 1] || top * 0.6) / top + 0.04);
          const LW = 5 * k, LH = 26 * k, x = Math.round(sx - LW / 2), y = Math.round(sy - LH - 3 * k);
          ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(Math.round(sx - 4 * k), Math.round(sy - k), 8 * k, 2 * k);
          ctx.fillStyle = 'rgb(28,34,40)'; ctx.fillRect(x - k, y - k, LW + 2 * k, LH + 2 * k);
          for (let i = 0; i < 13; i++) { ctx.fillStyle = i % 2 ? 'rgb(240,240,236)' : 'rgb(200,60,52)'; ctx.fillRect(x, y + i * 2 * k, LW, 2 * k); }
          const wh = Math.round(LH * lvl), wave = Math.round(Math.sin(t * 3 + s.lat * 1e3) * k * 0.6);
          ctx.fillStyle = `rgba(${rgb.join(',')},0.85)`; ctx.fillRect(x, y + LH - wh + wave, LW, wh - wave);
          ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x, y + LH - wh + wave, LW, k);
          if (view.sx > 0.45) {
            const sh = simHodnoty(s), tr = sh ? sh.tr : trend(s), sip = tr == null || Math.abs(tr) < 0.5 ? '' : tr > 0 ? ' ▲' : ' ▼';
            const txt = sh ? `${cis(sh.h)} cm${sip}` : h == null ? '–' : `${cis(h)} cm${sip}`;
            ctx.font = `bold ${8 + 2 * k}px monospace`; ctx.textAlign = 'center';
            ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,24,28,0.9)'; ctx.strokeText(txt, sx, y - 3);
            ctx.fillStyle = st === 0 || st === 'nic' ? '#fff' : `rgb(${rgb.join(',')})`; ctx.fillText(txt, sx, y - 3);
          }
          drawn.push([sx, y + LH / 2, s]);
        }
      }, { layer: 'top', priority: 3 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
