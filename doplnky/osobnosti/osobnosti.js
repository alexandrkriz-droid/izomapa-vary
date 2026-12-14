// Doplněk „Procházka s osobností“: osobnosti z assets/doplnky/osobnosti.json stojí jako pixelové postavičky na začátku
// své trasy. Kliknutím se otevře karta s úvodem a tlačítkem „Vydat se na procházku“: postava jde po pěšinách od zastavení
// k zastavení, mapa ji sleduje a na každém zastavení karta ukáže příběh se zdrojem. Vrstva se zapíná v menu (výchozí vypnuto).
(() => {
  const ID = 'osobnosti';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RYCHLOST = 22;          // m/s „mapového času“ – kilometrová trasa projde asi za 45 s
  const ZOOM = 22;              // přiblížení při procházce
  const metry = (a, b) => Math.hypot((a[0] - b[0]) * 111320, (a[1] - b[1]) * 111320 * Math.cos(50.22 * Math.PI / 180));

  // pixelová postavička (12 × 22 px v jednotkách k); řádky: klobouk/koruna, hlava, kabát, nohy
  function postava(ctx, x, y, k, P, faze, korunka) {
    const R = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x + dx * k), Math.round(y + dy * k), Math.ceil(w * k), Math.ceil(h * k)); };
    const kab = `rgb(${P.kabat || [80, 80, 90]})`, klo = `rgb(${P.klobouk || [30, 30, 34]})`, obr = '#14181c';
    R(-5, -2, 10, 3, 'rgba(0,0,0,.28)');                                   // stín
    const kr = faze ? 1 : -1;                                               // nohy
    R(-3 + kr, -6, 2, 5, '#2a2a30'); R(1 - kr, -6, 2, 5, '#2a2a30');
    R(-4, -15, 8, 10, obr); R(-3, -14, 6, 9, kab);                         // kabát
    R(-1, -13, 2, 6, 'rgba(255,255,255,.35)');                              // knoflíky / světlo
    R(-3, -19, 6, 5, obr); R(-2, -18, 4, 4, '#f0c8a0');                    // hlava
    if (korunka) { R(-3, -22, 6, 3, klo); R(-3, -23, 1, 1, klo); R(0, -23, 1, 1, klo); R(2, -23, 1, 1, klo); }
    else { R(-4, -20, 8, 2, klo); R(-2, -23, 4, 3, klo); }                  // klobouk
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.osobnosti?.length) return;
      const O = D.osobnosti.map((o) => {
        const img = o.cara.map(([la, lo]) => api.latLonToImg(la, lo, 0.6));
        const cum = [0]; for (let i = 1; i < o.cara.length; i++) cum.push(cum[i - 1] + metry(o.cara[i - 1], o.cara[i]));
        return { ...o, img, cum, zast: o.zastaveni.map((z) => ({ ...z, img: img[z.i] })) };
      });
      let on = false, chuze = null, kresleno = [];
      // chuze: { o, cil (index zastavení), d (metry od začátku), stav: 'jde' | 'stoji', navstiveno: Set }

      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-osobnosti"> Procházka s osobností';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => { on = e.target.checked; if (!on) { chuze = null; } });
      }

      const bod = (o, d) => {                                              // pozice na čáře ve vzdálenosti d (metry)
        const c = o.cum; let i = 1; while (i < c.length - 1 && c[i] < d) i++;
        const t = c[i] > c[i - 1] ? Math.max(0, Math.min(1, (d - c[i - 1]) / (c[i] - c[i - 1]))) : 1;
        const a = o.img[i - 1], b = o.img[i];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0]];
      };

      function tlacitka(html) {
        $('cardLinks').innerHTML = html;
        $('cardLinks').querySelectorAll('[data-os]').forEach((b) => b.addEventListener('click', (e) => {
          e.stopPropagation(); akce(b.dataset.os);
        }));
      }

      function kartaUvod(o) {
        $('cardTitle').textContent = o.jmeno;
        $('cardText').textContent = o.uvod; $('cardText').hidden = false;
        const rows = [['Ve Varech', o.roky], ['Procházka', `${o.zast.length} zastavení, asi ${String(o.delka_km).replace('.', ',')} km`],
          ['Zastavení', o.zast.map((z) => z.nazev.replace(/ \(.*\)$/, '')).join(' → ')]];
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        tlacitka(`<button type="button" data-os="start" style="font-weight:bold">Vydat se na procházku ▶</button>` +
          (o.zdroj ? `<a href="${esc(o.zdroj)}" target="_blank" rel="noopener" style="display:block;margin-top:6px">Zdroj</a>` : ''));
        $('card').hidden = false;
        kartaPro = o;
      }

      function kartaZastaveni(o, j) {
        const z = o.zast[j];
        $('cardTitle').textContent = `${j + 1}/${o.zast.length} · ${z.nazev}`;
        $('cardText').textContent = z.text; $('cardText').hidden = false;
        const rows = [['Osobnost', o.jmeno], ['Kdy', z.rok], ['Adresa', z.adresa]].filter(([, v]) => v);
        $('cardDl').innerHTML = rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
        const dal = j < o.zast.length - 1 ? `<button type="button" data-os="dal" style="font-weight:bold">Dál ▶</button> ` : '<b>Konec procházky.</b> ';
        tlacitka(`${dal}<button type="button" data-os="konec">Ukončit</button>` +
          (z.zdroj ? `<a href="${esc(z.zdroj)}" target="_blank" rel="noopener" style="display:block;margin-top:6px">Zdroj</a>` : ''));
        $('card').hidden = false;
        kartaPro = o;
      }
      let kartaPro = null;

      function akce(co) {
        if (co === 'start' && kartaPro) {
          const o = kartaPro;
          window.Izomapa?.udalost?.('osobnost_' + o.id);
          chuze = { o, cil: 0, d: 0, stav: 'stoji', navstiveno: new Set([0]) };
          const [x, y] = o.zast[0].img; api.panTo(x, y, ZOOM, true);
          kartaZastaveni(o, 0);
        } else if (co === 'dal' && chuze && chuze.stav === 'stoji' && chuze.cil < chuze.o.zast.length - 1) {   // dvojklik nepřeskočí zastavení
          chuze.cil++; chuze.stav = 'jde';
          $('card').hidden = true;
        } else if (co === 'konec') {
          chuze = null; $('card').hidden = true;
        }
      }

      offs.push(api.onMapClick((e) => {
        if (!on) return false;
        let best = null, bd = 1e9;
        for (const [o, j, sx, sy, r] of kresleno) {
          const d = Math.hypot(e.screenX - sx, e.screenY - sy) - r;   // r = poloměr zásahu
          if (d < bd) { bd = d; best = [o, j]; }
        }
        if (!best || bd > 0) return false;
        const [o, j] = best;
        if (j < 0) kartaUvod(o); else kartaZastaveni(o, j);
        return true;
      }, { priority: 5 }));

      offs.push(api.onFrame((ctx, view, t) => {
        kresleno = [];
        if (!on) return;
        if (chuze?.stav === 'stoji' && $('card')?.hidden) chuze = null;     // zavřená karta = konec procházky
        const k = Math.max(2, Math.min(5, Math.round(1.5 + view.sx * 2.5)));
        ctx.save(); ctx.imageSmoothingEnabled = false; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        for (const o of O) {
          const aktivni = chuze?.o === o, a = chuze && !aktivni ? 0.3 : 0.9;
          const rgb = o.postava?.kabat || [90, 90, 100];
          // trasa
          const pts = o.img.map(([x, y]) => view.toScreen(x, y));
          if (aktivni || !chuze) {
            ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
            ctx.setLineDash([]); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,255,255,${a * 0.6})`; ctx.stroke();
            ctx.setLineDash([6, 5]); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(${rgb.join(',')},${a})`; ctx.stroke();
            ctx.setLineDash([]);
            o.zast.forEach((z, j) => {
              const [zx, zy] = view.toScreen(z.img[0], z.img[1]);
              const hotovo = aktivni && chuze.navstiveno.has(j);
              ctx.fillStyle = hotovo ? `rgba(${rgb.join(',')},${a})` : `rgba(255,255,255,${a})`;
              ctx.strokeStyle = `rgba(${rgb.join(',')},${a})`; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(zx, zy, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              if (view.sx > 0.5) {
                ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillStyle = hotovo ? '#fff' : `rgb(${rgb.join(',')})`; ctx.fillText(String(j + 1), zx, zy + 0.5);
              }
              kresleno.push([o, j, zx, zy, 12]);
            });
          }
          // postava
          let px, py, ix, iy, faze = false;
          if (aktivni) {
            const cilD = o.cum[o.zast[chuze.cil].i];
            if (chuze.stav === 'jde') {
              chuze.d = Math.min(cilD, chuze.d + RYCHLOST * Math.min(0.1, view.dt || 0.016));
              if (chuze.d >= cilD) { chuze.stav = 'stoji'; chuze.navstiveno.add(chuze.cil); kartaZastaveni(o, chuze.cil); }
              faze = Math.floor(t * 6) % 2 === 0;
            }
            [ix, iy] = bod(o, chuze.d);
            [px, py] = view.toScreen(ix, iy);
            if (chuze.stav === 'jde') api.panTo(ix, iy, undefined, false);   // kamera jde s postavou
          } else {
            [ix, iy] = o.zast[0].img; [px, py] = view.toScreen(ix, iy);
          }
          if (!view.vis(ix, iy, 60)) continue;
          ctx.globalAlpha = a;
          postava(ctx, px, py, k, o.postava || {}, faze, o.id === 'karel-iv');
          if (!chuze || aktivni) {                                           // jmenovka
            const txt = o.jmeno.split(' ').slice(-1)[0] === 'Veliký' ? 'Petr Veliký' : o.jmeno.replace('Johann Wolfgang ', '');
            ctx.font = `bold ${9 + k}px monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
            ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,24,28,.9)'; ctx.strokeText(txt, px, py - 25 * k);
            ctx.fillStyle = '#fff'; ctx.fillText(txt, px, py - 25 * k);
          }
          ctx.globalAlpha = 1;
          kresleno.push([o, -1, px, py - 14 * k, 14 * k]);   // postava i jmenovka
        }
        ctx.restore();
      }, { layer: 'top', priority: 3 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
