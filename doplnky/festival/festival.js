// Doplněk „Filmový festival“: v termínu KVIFF (assets/doplnky/festival.json, jinak pravidlo „od prvního pátku
// v červenci 9 dní“) červený koberec před Thermalem se sloupky a lany, dav fanoušků za zábranou, fotografové
// s blesky a hvězdy, které po koberci pomalu kráčejí. V noci dva reflektory na obloze. Mimo termín se nic nekreslí;
// náhled kdykoli: přidat do adresy ?festival (např. http://…/?festival#leto@50.2287,12.8757,0.25).
(() => {
  const ID = 'festival';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);

  function hash(i) { let x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function terminy(D, rok) {
    const r = (D.rocniky || []).find((x) => x.od.startsWith(String(rok)));
    if (r) return [r.od, r.do];
    if (D.pravidlo !== 'prvni_patek_cervence_9_dni') return null;
    const d = new Date(rok, 6, 1);
    while (d.getDay() !== 5) d.setDate(d.getDate() + 1);
    const od = iso(d); d.setDate(d.getDate() + 8);
    return [od, iso(d)];
  }

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D?.koberec) return;
      const vynutit = /[?&]festival\b/.test(location.search);
      const dnes = new Date(), t = terminy(D, dnes.getFullYear());
      const vTerminu = t && iso(dnes) >= t[0] && iso(dnes) <= t[1];
      if (!vynutit && !vTerminu) return;
      let on = true;

      const anchor = $('l-hover')?.closest('label');
      if (anchor) {
        const lab = document.createElement('label');
        lab.innerHTML = '<input type="checkbox" id="l-festival" checked> Filmový festival';
        anchor.parentNode.insertBefore(lab, anchor);
        lab.querySelector('input').addEventListener('change', (e) => { on = e.target.checked; });
      }

      // geometrie koberce v metrech (osa u = podél koberce, v = napříč) → lat/lon → obraz
      const K = D.koberec, [la0, lo0] = K.od, [la1, lo1] = K.do;
      const mLat = 111320, mLon = 111320 * Math.cos((la0 * Math.PI) / 180);
      const ex = (lo1 - lo0) * mLon, ey = (la1 - la0) * mLat, L = Math.hypot(ex, ey);
      const ux = ex / L, uy = ey / L, vx = -uy, vy = ux, W = K.sirka || 4;
      const bod = (u, v, h = 0) => api.latLonToImg(la0 + (uy * u + vy * v) / mLat, lo0 + (ux * u + vx * v) / mLon, h);

      // statické rozmístění: sloupky, dav (2 řady na každé straně), fotografové
      // dav: K.dav = "obe" (výchozí) nebo strana -1 / 1 (druhá strana je fasáda se vstupem, tam nikdo nestojí)
      const STRANY = K.dav === -1 || K.dav === 1 ? [K.dav] : [-1, 1];
      const sloupky = [];
      for (let u = 1; u <= L - 1; u += 3) for (const s of STRANY) sloupky.push([u, s * (W / 2 + 0.6)]);
      const lide = [];
      let i = 0;
      for (let u = 0.5; u <= L - 0.5; u += 0.75) for (const s of STRANY) for (const rada of [1.5, 2.3, 3.1]) {
        i++;
        if (hash(i) < 0.12) continue;
        lide.push({ u: u + (hash(i + 7) - 0.5) * 0.4, v: s * (W / 2 + rada + hash(i + 3) * 0.3), barva: i % 6,
          foto: rada < 2 && hash(i + 11) < 0.22, faze: hash(i + 5) * 10 });
      }
      const OBLEK = [[40, 44, 60], [196, 60, 70], [230, 230, 232], [70, 120, 190], [236, 190, 70], [90, 150, 100]];
      const PLET = [[240, 200, 170], [214, 170, 130], [170, 120, 90]];

      let tma = 1;                                            // ztmavení v noci (1 = den)
      const c3 = (rgb, f = 1) => `rgb(${rgb.map((v) => Math.round(v * tma * f)).join(',')})`;

      function postava(ctx, x, y, k, telo, plet, hvezda) {
        const p = Math.max(1, Math.round(k * 0.22));          // pixel ≈ 22 cm
        const w = 2 * p, h = 5 * p;
        ctx.fillStyle = c3(telo); ctx.fillRect(Math.round(x - p), Math.round(y - h), w, h);
        ctx.fillStyle = c3(plet); ctx.fillRect(Math.round(x - p), Math.round(y - h - 2 * p), w, 2 * p);
        if (hvezda) { ctx.fillStyle = c3([250, 230, 140]); ctx.fillRect(Math.round(x - p), Math.round(y - h - 2 * p), w, p); }
      }

      offs.push(api.onFrame((ctx, view, tt) => {
        if (!on || view.sx < 0.12) return;
        tma = 1 - 0.45 * Math.min(1, view.night || 0);        // koberec je osvětlený, proto ne úplná tma
        const S = (u, v, h) => { const p = bod(u, v, h); return view.toScreen(p[0], p[1]); };
        const [cx, cy] = S(L / 2, 0, 0);
        if (cx < -400 || cy < -400 || cx > ctx.canvas.width + 400 || cy > ctx.canvas.height + 400) return;
        const k = Math.abs(S(0, 0, 1)[1] - S(0, 0, 0)[1]);     // pixely na metr výšky
        ctx.save(); ctx.imageSmoothingEnabled = false;

        // koberec
        const roh = [S(0, -W / 2), S(L, -W / 2), S(L, W / 2), S(0, W / 2)];
        ctx.beginPath(); roh.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
        ctx.fillStyle = c3([178, 24, 38]); ctx.fill();
        ctx.lineWidth = Math.max(1, k * 0.15); ctx.strokeStyle = c3([120, 14, 24]); ctx.stroke();

        if (view.sx >= 0.3) {
          // objekty seřazené podle hloubky (obrazovkové y)
          const obj = [];
          for (const [u, v] of sloupky) obj.push({ t: 's', u, v, y: S(u, v, 0)[1] });
          for (const c of lide) obj.push({ t: 'c', c, y: S(c.u, c.v, 0)[1] });
          const n = 2, noc = view.night > 0.55;
          for (let j = 0; j < n; j++) {                       // hvězdy kráčí tam a zpět, zastavují se
            const per = 70, f = ((tt / per + j * 0.5) % 1), z = f < 0.5 ? f * 2 : 2 - f * 2;
            const u = 1 + (L - 2) * (z < 0.1 ? 0 : z > 0.9 ? 1 : (z - 0.1) / 0.8);
            const v = (j ? 0.5 : -0.5);
            obj.push({ t: 'h', u, v, j, y: S(u, v, 0)[1] });
          }
          if (K.globus != null) obj.push({ t: 'g', u: K.globus, v: 0, y: S(K.globus, 0, 0)[1] });   // socha s glóbem
          obj.sort((a, b) => a.y - b.y);
          const lano = (s) => {                               // červené lano mezi sloupky
            ctx.strokeStyle = c3([150, 20, 30]); ctx.lineWidth = Math.max(1, k * 0.08); ctx.beginPath();
            sloupky.filter(([, v]) => Math.sign(v) === s).forEach(([u, v], q) => {
              const [x, y] = S(u, v, 0.85); (q ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
            });
            ctx.stroke();
          };
          for (const o of obj) {
            if (o.t === 's') {
              const [x0, y0] = S(o.u, o.v, 0), [, y1] = S(o.u, o.v, 1);
              ctx.fillStyle = c3([214, 176, 70]); ctx.fillRect(Math.round(x0 - k * 0.06), Math.round(y1), Math.max(1, Math.round(k * 0.12)), Math.round(y0 - y1));
            } else if (o.t === 'c') {
              const c = o.c, [x, y] = S(c.u, c.v, 0);
              const skok = Math.max(0, Math.sin(tt * 3 + c.faze)) > 0.97 ? k * 0.15 : 0;   // občas poskočí
              postava(ctx, x, y - skok, k, OBLEK[c.barva], PLET[c.barva % 3], false);
              if (c.foto && Math.sin(tt * 1.7 + c.faze * 3) > 0.985) {                       // blesk
                const [fx, fy] = S(c.u, c.v, 1.9), r = Math.max(3, k * 0.6);
                ctx.fillStyle = 'rgba(255,255,255,0.95)';
                ctx.fillRect(Math.round(fx - r), Math.round(fy - 1), Math.round(2 * r), 2);
                ctx.fillRect(Math.round(fx - 1), Math.round(fy - r), 2, Math.round(2 * r));
              }
            } else if (o.t === 'g') {                         // bílý podstavec, stříbrná postava, svítící koule
              const vs = STRANY.length === 1 ? -STRANY[0] * (W / 2 - 0.8) : 0;
              const [x0, y0] = S(o.u, vs, 0), [, y1] = S(o.u, vs, 1.3), [, y2] = S(o.u, vs, 3.2), [, y3] = S(o.u, vs, 3.8);
              const p = Math.max(1, Math.round(k * 0.25));
              ctx.fillStyle = c3([236, 236, 232]); ctx.fillRect(Math.round(x0 - 2 * p), Math.round(y1), 4 * p, Math.round(y0 - y1));
              ctx.fillStyle = c3([196, 198, 204]); ctx.fillRect(Math.round(x0 - p / 2), Math.round(y2), Math.max(1, p), Math.round(y1 - y2));
              const r = Math.max(2, k * 0.45);
              ctx.fillStyle = view.night > 0.55 ? 'rgb(255,248,226)' : c3([244, 244, 240]);
              ctx.beginPath(); ctx.arc(x0, y3, r, 0, Math.PI * 2); ctx.fill();
            } else {
              const [x, y] = S(o.u, o.v, 0);
              postava(ctx, x, y, k, o.j ? [20, 20, 24] : [236, 236, 240], PLET[o.j], true);
            }
          }
          STRANY.forEach(lano);
          if (noc) {                                          // rozsvícený koberec v noci
            ctx.globalCompositeOperation = 'lighter';
            ctx.beginPath(); roh.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
            ctx.fillStyle = 'rgba(255,170,120,0.10)'; ctx.fill();
            ctx.globalCompositeOperation = 'source-over';
          }
        }
        ctx.restore();
      }, { layer: 'world', priority: 6 }));

      // reflektory v noci
      offs.push(api.onFrame((ctx, view, tt) => {
        if (!on || view.night < 0.55 || view.sx < 0.05) return;
        const [x, y] = (() => { const p = bod(L, 0, 0); return view.toScreen(p[0], p[1]); })();
        if (x < -600 || x > ctx.canvas.width + 600 || y < -200 || y > ctx.canvas.height + 1200) return;
        const len = Math.max(ctx.canvas.height, 900);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const [s, f] of [[-1, 0], [1, 2.1]]) {
          const a = -Math.PI / 2 + s * 0.25 + Math.sin(tt * 0.35 + f) * 0.35, sp = 0.05;
          const g = ctx.createLinearGradient(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len);
          g.addColorStop(0, 'rgba(255,240,200,0.30)'); g.addColorStop(1, 'rgba(255,240,200,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(a - sp) * len, y + Math.sin(a - sp) * len);
          ctx.lineTo(x + Math.cos(a + sp) * len, y + Math.sin(a + sp) * len); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }, { layer: 'sky', priority: 6 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
