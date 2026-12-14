// Doplněk „Procházkové trasy“: trasy z assets/doplnky/trasy.json jako barevné přerušované čáry nad mapou.
// Vrstva se zapíná v menu Vrstvy (výchozí vypnuto). Kliknutím na čáru nebo na číslo trasy se otevře karta mapy
// s popisem, délkou, značením, zastaveními a odkazem na zdroj.
(() => {
  const ID = 'trasy';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PALETA = [[214, 58, 74], [126, 76, 196], [232, 128, 32], [24, 150, 140], [204, 64, 170], [60, 110, 210]];

  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.trasy?.length) return;
      const T = D.trasy.map((t, i) => ({
        ...t,
        rgb: t.barva || PALETA[i % PALETA.length],
        img: t.cara.map(([la, lo]) => api.latLonToImg(la, lo, 0.6)),
        zast: (t.zastaveni || []).map((z) => ({ ...z, img: api.latLonToImg(z.lat, z.lon, 0.6) })),
      }));
      let on = false, vybrana = null, kresleno = [];

      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-trasy"> Procházkové trasy';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => { on = e.target.checked; if (!on) vybrana = null; });
      }

      function karta(t) {
        if (!$('card')) return;
        vybrana = t;
        window.Izomapa?.udalost?.('trasa_' + t.id);
        $('cardTitle').textContent = `${t.cislo ? t.cislo + '. ' : ''}${t.nazev}`;
        $('cardText').textContent = t.popis || ''; $('cardText').hidden = !t.popis;
        const km = (v) => String(v).replace('.', ',');
        const delka = t.delka_km != null ? `${km(t.delka_km)} km` : t.delka_mapa_km ? `asi ${km(Math.round(t.delka_mapa_km * 10) / 10)} km (změřeno v mapě)` : null;
        const rows = [['Délka', delka], ['Doba', t.doba_min ? `asi ${t.doba_min} min` : null],
          ['Převýšení', t.prevyseni_m ? `${t.prevyseni_m} m` : null], ['Značení', t.znaceni],
          ['Zastavení', (t.zastaveni || []).map((z) => z.nazev).join(' → ') || null]].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        $('cardLinks').innerHTML = t.zdroj ? `<a href="${esc(t.zdroj)}" target="_blank" rel="noopener">Zdroj</a>` : '';
        $('card').hidden = false;
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [t, pts] of kresleno) {
          for (let i = 1; i < pts.length; i++) {
            const d = segDist(e.screenX, e.screenY, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
            if (d < bd) { bd = d; best = t; }
          }
        }
        if (best && bd < 9) { karta(best); return true; }
        return false;
      }, { priority: 4 }));

      offs.push(api.onFrame((ctx, view, t) => {
        kresleno = [];
        if (!on) return;
        if ($('card')?.hidden) vybrana = null;
        const w = Math.max(3, Math.min(7, Math.round(3 + view.sx * 4)));
        ctx.save();
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        const poradi = vybrana ? [...T.filter((x) => x !== vybrana), vybrana] : T;
        for (const tr of poradi) {
          const pts = tr.img.map(([x, y]) => view.toScreen(x, y));
          kresleno.push([tr, pts]);
          const tlumit = vybrana && vybrana !== tr;
          const a = tlumit ? 0.35 : 0.95;
          ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.setLineDash([]); ctx.lineWidth = w + 4; ctx.strokeStyle = `rgba(255,255,255,${a * 0.75})`; ctx.stroke();
          ctx.lineWidth = w + 1; ctx.strokeStyle = `rgba(20,24,28,${a * 0.5})`; ctx.stroke();
          ctx.setLineDash([w * 2.2, w * 1.4]); ctx.lineDashOffset = -t * w * 4;   // pomalu „běžící“ čárky
          ctx.lineWidth = w; ctx.strokeStyle = `rgba(${tr.rgb.join(',')},${a})`; ctx.stroke();
          // zastavení
          ctx.setLineDash([]);
          for (const z of tr.zast) {
            const [zx, zy] = view.toScreen(z.img[0], z.img[1]);
            ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.strokeStyle = `rgba(${tr.rgb.join(',')},${a})`; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(zx, zy, w * 0.9 + 1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // číslo trasy na začátku
          if (pts.length && tr.cislo) {
            const [sx, sy] = pts[0], r = 7 + w;
            ctx.fillStyle = `rgba(${tr.rgb.join(',')},${tlumit ? 0.5 : 1})`; ctx.strokeStyle = 'rgba(20,24,28,0.9)'; ctx.lineWidth = 2;
            ctx.fillRect(Math.round(sx - r), Math.round(sy - r), 2 * r, 2 * r); ctx.strokeRect(Math.round(sx - r), Math.round(sy - r), 2 * r, 2 * r);
            ctx.font = `bold ${10 + w}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fff'; ctx.fillText(String(tr.cislo), sx, sy + 1);
            kresleno.push([tr, [[sx - 1, sy], [sx + 1, sy]]]);
          }
        }
        ctx.restore();
      }, { layer: 'top', priority: 2 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
