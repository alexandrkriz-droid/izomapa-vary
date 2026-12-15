// Doplněk „Odstávky elektřiny a vody“: plánované odstávky elektřiny (ČEZ Distribuce) a havárie a plánované opravy vody (Vodakva)
// přes /api/odstavky (functions/api/odstavky.js). Vrstva se zapíná ve Vrstvách (výchozí vypnuto), obnova po 30 min.
// Dotčené ulice se najdou podle názvu mezi ulicemi mapy (`ulice` z načtených čtverců): ČEZ je dává v datech, u vody se hledají
// v textu oznámení. Elektřina žlutě, voda modře; havárie plnou čarou s pulzující značkou, plánovaná čárkovaně, budoucí bledě.
// Zobrazují se probíhající a ty, které začnou do `dni_dopredu` dní. Text vodáren se ukazuje doslova.
(() => {
  const ID = 'odstavky';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BARVA = { elektrina: [242, 194, 48], voda: [47, 143, 224] };
  const ZDROJ = { elektrina: 'Zdroj: ČEZ Distribuce (bezstavy.cz).', voda: 'Zdroj: Vodakva – Vodárny a kanalizace Karlovy Vary.' };
  const NAZEV = { elektrina: { planovana: 'Plánovaná odstávka elektřiny', havarie: 'Porucha elektřiny' }, voda: { planovana: 'Plánovaná odstávka vody', havarie: 'Havárie vody' } };
  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').replace(/^nám\. /, 'náměstí ').trim();

  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID) || {};
      const URL_API = D.api || '/api/odstavky', OBNOVA = Math.max(5, D.obnova_min || 30) * 60e3, DOPREDU = (D.dni_dopredu || 7) * 864e5;
      const ULICE = new Map();                    // normalizovaný název -> { n, cary: [[[ix, iy]…]…] } (obrázek)
      let on = false, vse = [], polozky = [], vybrana = null, kresleno = [], casovac = null, pocitano = false, nUl = 0, lab = null, hlasit = false;

      api.onChunkLoaded?.((k, d) => {
        for (const [n, , w] of d.ulice || []) {
          const key = norm(n);
          if (!ULICE.has(key)) ULICE.set(key, { n, cary: [] });
          const pts = [];
          for (let i = 0; i + 1 < w.length; i += 2) pts.push(api.toImg(w[i], w[i + 1], api.gz(w[i], w[i + 1]) + 0.3));
          ULICE.get(key).cary.push(pts);
        }
        if (on && vse.length) pripravit();
      }, { replay: true });

      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-odstavky"> <span>Odstávky elektřiny a vody</span>';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => {
          on = e.target.checked;
          clearInterval(casovac); casovac = null;
          if (on) {
            hlasit = true; nacti(); casovac = setInterval(nacti, OBNOVA);
            if (!pocitano) { pocitano = true; api.udalost?.('odstavky'); }
          } else vybrana = null;
        });
      }
      offs.push(() => clearInterval(casovac));

      // ulice položky: u elektřiny z dat ČEZ, u vody názvy ulic mapy nalezené v textu (nejdelší napřed, celé slovo)
      let jmena = null, jmenaN = -1;
      function uliceVTextu(text) {
        if (!jmena || jmenaN !== ULICE.size) { jmena = [...ULICE.values()].map((u) => u.n).filter((n) => n.length > 3).sort((a, b) => b.length - a.length); jmenaN = ULICE.size; }
        const t = ' ' + text.toLowerCase().replace(/[,.;:()–-]/g, ' ') + ' ', out = [];
        for (const n of jmena) {
          const k = ' ' + n.toLowerCase().replace(/[,.;:()–-]/g, ' ') + ' ';
          if (t.includes(k) && !out.some((o) => o.toLowerCase().includes(n.toLowerCase()))) out.push(n);
        }
        return out.map((n) => ({ n, cisla: '' }));
      }
      function pripravit() {
        nUl = ULICE.size;
        const now = Date.now();
        polozky = [];
        for (const it of vse) {
          const od = it.od ? Date.parse(it.od) : null, konec = it.do ? Date.parse(it.do) : null;
          if (konec && konec < now) continue;
          if (od && od > now + DOPREDU) continue;
          it.budouci = !!(od && od > now);
          const ul = it.typ === 'voda' ? uliceVTextu(it.text || '') : it.ulice || [];
          it.ulMapy = ul;
          it.cary = [];
          for (const u of ul) { const m = ULICE.get(norm(u.n)); if (m) it.cary.push(...m.cary); }
          polozky.push(it);
        }
        const nn = polozky.length;
        if (lab) lab.querySelector('span').textContent = 'Odstávky elektřiny a vody' + (on && nn ? ` (${nn})` : '');
        if (vybrana) vybrana = polozky.find((p) => p.id === vybrana.id) || null;
      }
      async function nacti() {
        try {
          const r = await fetch(URL_API, { cache: 'no-cache' });
          if (!r.ok) throw new Error(r.status);
          const j = await r.json();
          vse = j.polozky || [];
          pripravit();
          if (hlasit) { hlasit = false; if (on && !polozky.length) prazdno(); }   // po zapnutí vrstvy: nic se neděje -> okénko
        } catch (e) { console.warn('Odstávky: data teď nejdou načíst', e); }
      }

      const datum = (s) => { if (!s) return null; const d = new Date(s); return Number.isNaN(+d) ? s : d.toLocaleString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
      function prazdno() {                                // okénko „nic tu teď není“ (karta mapy, zavírá se křížkem)
        if (!$('card')) return;
        vybrana = null;
        $('cardTitle').textContent = 'Odstávky elektřiny a vody';
        $('cardText').textContent = 'Na území mapy teď neprobíhá žádná odstávka ani havárie elektřiny nebo vody a žádná není ohlášená na příštích 7 dní.';
        $('cardText').hidden = false; $('cardText').style.whiteSpace = '';
        $('cardDl').innerHTML = '';
        $('cardLinks').innerHTML = `<small>${esc(ZDROJ.elektrina)} ${esc(ZDROJ.voda)}</small>`;
        $('card').hidden = false;
      }
      function karta(it) {
        if (!$('card')) return;
        vybrana = it;
        api.udalost?.('odstavka_karta');
        $('cardTitle').textContent = (NAZEV[it.typ] || {})[it.druh] || 'Odstávka';
        let txt = '';
        if (it.typ === 'voda') txt = it.text || '';                       // doslova z webu vodáren
        else {
          const r = (it.ulice || []).map((u) => u.n + (u.cisla ? ' ' + u.cisla : ''));
          if (it.casti?.length) r.push(...it.casti.map((c) => c + ' (celá část nebo bez ulic)'));
          txt = r.join('\n');
        }
        $('cardText').textContent = txt; $('cardText').hidden = !txt; $('cardText').style.whiteSpace = 'pre-line';
        const rows = [['Obec', it.obec], ['Od', datum(it.od)], [it.typ === 'voda' && it.druh === 'havarie' && !it.od ? 'Obnovení' : 'Do', datum(it.do)]].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        const odkaz = it.odkaz ? `<a href="${esc(it.odkaz)}" target="_blank" rel="noopener">${it.typ === 'elektrina' ? 'Oznámení (PDF)' : 'Web vodáren'}</a> ` : '';
        $('cardLinks').innerHTML = `${odkaz}<small>${esc(ZDROJ[it.typ] || '')}</small>`;
        $('card').hidden = false;
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [it, pts, r] of kresleno) {
          if (r) { const d = Math.hypot(e.screenX - pts[0][0], e.screenY - pts[0][1]) - r; if (d < bd) { bd = d; best = it; } continue; }
          for (let i = 1; i < pts.length; i++) { const d = segDist(e.screenX, e.screenY, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]); if (d < bd) { bd = d; best = it; } }
        }
        if (best && bd < 10) { karta(best); return true; }
        return false;
      }, { priority: 5 }));

      function blesk(ctx, x, y, r) {
        ctx.beginPath();
        ctx.moveTo(x + r * 0.15, y - r * 0.75); ctx.lineTo(x - r * 0.4, y + r * 0.1); ctx.lineTo(x - r * 0.02, y + r * 0.1);
        ctx.lineTo(x - r * 0.2, y + r * 0.75); ctx.lineTo(x + r * 0.42, y - r * 0.12); ctx.lineTo(x + r * 0.03, y - r * 0.12); ctx.closePath();
        ctx.fillStyle = '#16191f'; ctx.fill();
      }
      function kapka(ctx, x, y, r) {
        ctx.beginPath(); ctx.moveTo(x, y - r * 0.7);
        ctx.bezierCurveTo(x + r * 0.15, y - r * 0.35, x + r * 0.45, y - r * 0.05, x + r * 0.45, y + r * 0.22);
        ctx.arc(x, y + r * 0.22, r * 0.45, 0, Math.PI);
        ctx.bezierCurveTo(x - r * 0.45, y - r * 0.05, x - r * 0.15, y - r * 0.35, x, y - r * 0.7);
        ctx.fillStyle = '#fff'; ctx.fill();
      }

      offs.push(api.onFrame((ctx, view, t) => {
        kresleno = [];
        if (!on || !polozky.length) return;
        if (nUl !== ULICE.size) pripravit();
        if ($('card')?.hidden) vybrana = null;
        const w = Math.max(4, Math.min(12, Math.round(7 * view.sx * 1.2))), k = Math.max(1, Math.min(3, Math.round(view.sx * 2.5)));
        ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        for (const it of polozky) {
          const [R, G, B] = BARVA[it.typ] || BARVA.voda;
          const a = (vybrana && vybrana !== it ? 0.4 : 1) * (it.budouci ? 0.55 : 1);
          let znacka = null, delka = 0;
          for (const pts of it.cary) {
            if (pts.length < 2) continue;
            const s = pts.map(([x, y]) => view.toScreen(x, y));
            kresleno.push([it, s, 0]);
            ctx.beginPath(); s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            ctx.setLineDash([]); ctx.lineWidth = w + 4; ctx.strokeStyle = `rgba(20,24,28,${0.55 * a})`; ctx.stroke();
            if (it.druh === 'havarie') { ctx.lineWidth = w; ctx.strokeStyle = `rgba(${R},${G},${B},${a})`; ctx.stroke(); }
            else { ctx.setLineDash([w * 1.4, w]); ctx.lineDashOffset = -t * w * 1.5; ctx.lineWidth = w; ctx.strokeStyle = `rgba(${R},${G},${B},${a})`; ctx.stroke(); ctx.setLineDash([]); }
            let l = 0; for (let i = 1; i < s.length; i++) l += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]);
            if (l > delka) { delka = l; znacka = pts[Math.floor(pts.length / 2)]; }
          }
          if (!znacka) continue;
          const [x, y] = view.toScreen(znacka[0], znacka[1]), r = 7 + k * 2;
          if (it.druh === 'havarie') { const p = (t * 1.1) % 1; ctx.beginPath(); ctx.arc(x, y, r + p * r * 1.5, 0, Math.PI * 2); ctx.strokeStyle = `rgba(${R},${G},${B},${(1 - p) * a})`; ctx.lineWidth = 3; ctx.stroke(); }
          ctx.globalAlpha = a;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = `rgb(${R},${G},${B})`; ctx.fill();
          ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(20,24,28,0.9)'; ctx.stroke();
          (it.typ === 'elektrina' ? blesk : kapka)(ctx, x, y, r);
          ctx.globalAlpha = 1;
          kresleno.push([it, [[x, y]], r]);
        }
        ctx.restore();
      }, { layer: 'top', priority: 3 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
