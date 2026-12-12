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

      function karta(s) {
        if (!$('card')) return;
        otevrena = s;
        const st = stupen(s), h = posledni(s.data?.H), q = posledni(s.data?.Q), th = posledni(s.data?.TH), tr = trend(s);
        const trTxt = tr == null ? '' : Math.abs(tr) < 0.5 ? ', drží se' : tr > 0 ? `, stoupá ${cis(tr)} cm/h` : `, klesá ${cis(-tr)} cm/h`;
        $('cardTitle').textContent = `${s.tok} – ${s.nazev}`;
        $('cardText').textContent = s.sim != null ? `Simulace: takhle by mapa vypadala při stavu „${STUPNE[st].txt}“. Skutečná data jsou níž.` : `Stav: ${STUPNE[st].txt}.`;
        $('cardText').hidden = false;
        const spa = (s.spa_cm || []).filter((v) => v != null);
        const rows = [
          ['Vodní stav', h ? `${cis(h[1])} cm${trTxt}` : null],
          ['Průtok', q ? `${cis(q[1], 1)} m³/s` : null],
          ['Teplota vody', th ? `${cis(th[1], 1)} °C` : null],
          ['Povodňové stupně', spa.length ? spa.map((v) => `${v}`).join(' / ') + ' cm' : 'stanice je nemá'],
          ['Měřeno', h ? new Date(h[0]).toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'data nejsou k dispozici'],
        ].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('') + (h ? `<dt>24 h</dt><dd>${graf(s)}</dd>` : '');
        const sim = spa.length ? `<span style="display:block;margin:6px 0 2px">Simulace povodně:</span>` +
          [['vyp', null], ['1.', 1], ['2.', 2], ['3.', 3]].map(([t, v]) => `<button type="button" data-ohre-sim="${v ?? ''}"${s.sim === v ? ' aria-pressed="true" style="font-weight:bold"' : ''}>${t}</button>`).join(' ') : '';
        $('cardLinks').innerHTML = `${sim}<a href="https://opendata.chmi.cz/hydrology/now/" target="_blank" rel="noopener" style="display:block;margin-top:6px">Zdroj: ČHMÚ, otevřená data</a>`;
        $('cardLinks').querySelectorAll('[data-ohre-sim]').forEach((b) => b.addEventListener('click', (e) => {
          e.stopPropagation(); const v = b.dataset.ohreSim; s.sim = v === '' ? null : Number(v); karta(s);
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
            const tr = trend(s), sip = tr == null || Math.abs(tr) < 0.5 ? '' : tr > 0 ? ' ▲' : ' ▼';
            const txt = h == null ? '–' : `${cis(h)} cm${sip}`;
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
