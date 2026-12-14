// Doplněk „Prameny“: karlovarské léčivé prameny (assets/doplnky/prameny.json) jako pixelové kapky s číslem.
// Barva kapky podle teploty (teplé = oranžové, vlažné = žluté, studené = modré). Kliknutím se otevře karta mapy
// s názvem, teplotou, místem, krátkým textem a odkazem na zdroj. Vrstva „Prameny“ jde vypnout v menu Vrstvy.
(() => {
  const ID = 'prameny';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtT = (t, cca) => (t == null ? null : `${cca ? 'cca ' : ''}${String(t).replace('.', ',')} °C`);
  const barva = (t) => (t == null ? [120, 170, 200] : t >= 55 ? [232, 118, 48] : t >= 35 ? [236, 186, 60] : [70, 150, 214]);

  // pixelová kapka 9 × 12 + obrys (1 = výplň, 2 = světlo, 0 = nic)
  const KAPKA = [
    '....1....', '...111...', '...111...', '..11111..', '..12111..', '.1211111.',
    '.1211111.', '111111111', '111111111', '.1111111.', '..11111..', '...111...',
  ];
  const cache = new Map();
  function sprite(rgb) {
    const key = rgb.join(','); if (cache.has(key)) return cache.get(key);
    const c = document.createElement('canvas'); c.width = 11; c.height = 14;
    const g = c.getContext('2d');
    const on = (x, y) => KAPKA[y]?.[x] && KAPKA[y][x] !== '.';
    g.fillStyle = 'rgb(28,34,40)';
    for (let y = 0; y < 12; y++) for (let x = 0; x < 9; x++) if (on(x, y))
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) if (!on(x + dx, y + dy)) g.fillRect(x + 1 + dx, y + 1 + dy, 1, 1);
    for (let y = 0; y < 12; y++) for (let x = 0; x < 9; x++) {
      const v = KAPKA[y][x]; if (v === '.') continue;
      g.fillStyle = v === '2' ? 'rgb(255,255,255)' : `rgb(${rgb.join(',')})`; g.fillRect(x + 1, y + 1, 1, 1);
    }
    cache.set(key, c); return c;
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.prameny?.length) return;
      const P = D.prameny.map((p) => ({ ...p, img: api.latLonToImg(p.lat, p.lon, 1.5), rgb: barva(p.teplota) }));
      let on = true, drawn = [];

      // přepínač v menu Vrstvy (vedle Vánoční výzdoby)
      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-prameny" checked> Prameny';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => { on = e.target.checked; });
      }

      function karta(p) {
        window.Izomapa?.udalost?.('pramen');
        if (!$('card')) return;
        $('cardTitle').textContent = p.cislo ? `${p.cislo}. ${p.nazev}` : p.nazev;
        $('cardText').textContent = p.text || ''; $('cardText').hidden = !p.text;
        const rows = [['Teplota', fmtT(p.teplota, p.teplota_cca)], ['Kde', p.kde]].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        $('cardLinks').innerHTML = p.zdroj ? `<a href="${esc(p.zdroj)}" target="_blank" rel="noopener">Zdroj</a>` : '';
        $('card').hidden = false;
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [x, y, p] of drawn) { const d = Math.hypot(x - e.screenX, y - e.screenY); if (d < bd) { bd = d; best = p; } }
        if (best && bd < 16) { karta(best); return true; }
        return false;
      }, { priority: 5 }));

      offs.push(api.onFrame((ctx, view, t) => {
        drawn = [];
        if (!on || view.sx < 0.18) return;
        const k = Math.max(1, Math.min(3, Math.round(view.sx * 1.6)));      // zvětšení pixelů kapky
        const list = P.filter((p) => view.vis(p.img[0], p.img[1], 60)).sort((a, b) => a.img[1] - b.img[1]);
        ctx.imageSmoothingEnabled = false;
        for (const p of list) {
          const [sx, sy] = view.toScreen(p.img[0], p.img[1]);
          const bob = Math.round(Math.sin(t * 2 + p.lat * 1e4) * k * 0.6);
          const s = sprite(p.rgb), w = s.width * k, h = s.height * k;
          const x = Math.round(sx - w / 2), y = Math.round(sy - h - 2 * k + bob);
          ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(Math.round(sx - 3 * k), Math.round(sy - k), 6 * k, 2 * k);   // stín
          ctx.drawImage(s, x, y, w, h);
          if (view.sx > 0.5 && p.cislo) {                                     // číslo pramene
            ctx.font = `bold ${8 + 2 * k}px monospace`; ctx.textAlign = 'center';
            ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,24,28,0.9)'; ctx.strokeText(String(p.cislo), sx, y - 2);
            ctx.fillStyle = '#fff'; ctx.fillText(String(p.cislo), sx, y - 2);
          }
          drawn.push([sx, y + h / 2, p]);
        }
      }, { layer: 'top', priority: 3 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
