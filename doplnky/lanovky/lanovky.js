// Doplněk „Lanovky“: pozemní lanovky Diana a Imperial (assets/doplnky/lanovky.json, trasy z OpenStreetMap).
// Na každé jezdí dva vozy na jednom laně proti sobě: jeden stoupá, druhý klesá, ve výhybně se míjejí
// (vůz uhne na svou kolej). Po příjezdu stojí ve stanici, pak se jede zpět. Jen ve dne; v noci vozy stojí
// ve stanicích a svítí. Ilustrační provoz – rychlost a pauzy nejsou jízdní řád.
// Vůz = šikmý kvádr (sedí na svahu) se stupňovitou střechou, stínovaný sluncem od jihovýchodu jako vozidla mapy.
(() => {
  const ID = 'lanovky';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  let unsub = null;
  const SUNV = (() => { const v = [0.38, -0.68, 0.62], n = Math.hypot(...v); return v.map((q) => q / n); })();
  const lit = (rgb, d, k = 1) => { const f = k * (0.62 + 0.42 * Math.max(0, d)) / 0.88; return `rgb(${rgb.map((q) => Math.min(255, Math.round(q * f))).join(',')})`; };
  const sm = (x) => x * x * (3 - 2 * x);

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.lanovky) return;
      const lines = D.lanovky.map((L) => {
        const P = L.trasa.map(([la, lo]) => api.latLonToWorld(la, lo));
        const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
        const len = cum[cum.length - 1];
        const proj = (q) => {                                  // vzdálenost po trase k nejbližšímu bodu
          let best = 1e9, bs = 0;
          for (let i = 1; i < P.length; i++) {
            const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
            const u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l2));
            const d = Math.hypot(a[0] + dx * u - q[0], a[1] + dy * u - q[1]);
            if (d < best) { best = d; bs = cum[i - 1] + Math.sqrt(l2) * u; }
          }
          return bs;
        };
        let v0 = len * 0.45, v1 = len * 0.55;
        if (L.vyhybna) { const a = proj(api.latLonToWorld(...L.vyhybna[0])), b = proj(api.latLonToWorld(...L.vyhybna[1])); v0 = Math.min(a, b); v1 = Math.max(a, b); }
        const at = (s) => {                                    // bod a směr na trase
          s = Math.max(0, Math.min(len, s));
          let i = 1; while (i < P.length - 1 && cum[i] < s) i++;
          const a = P[i - 1], b = P[i], l = cum[i] - cum[i - 1] || 1, u = (s - cum[i - 1]) / l;
          return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (b[0] - a[0]) / l, (b[1] - a[1]) / l];
        };
        const V = L.rychlost || 3.5, STANI = L.stani || 45;     // m/s (obě dráhy jezdí kolem 3 m/s), pauza ve stanici (s)
        const jizda = len / V, cyklus = 2 * (jizda + STANI);
        const skryt = (s) => (L.skryt || []).some(([a, b]) => s >= a && s <= b);   // pod budovou / ve stanici
        const VZHLED = {
          diana: { skrin: [242, 242, 238], strecha: [236, 236, 232], pas: [1.0, 1.45, [36, 84, 176]], okna: [44, 50, 60], okna_od: 1.6,
                   dekor: [[86, 178, 120], [60, 130, 200], [120, 196, 110], [70, 110, 190]] },
          imperial: { skrin: [234, 214, 150], strecha: [226, 222, 210], pas: [1.0, 1.5, [226, 132, 40]], okna: [70, 78, 84], okna_od: 1.7 },
        };
        const vz = VZHLED[L.vzhled] || VZHLED[(L.nazev || '').toLowerCase()] || { skrin: L.barva || [200, 60, 50], strecha: [236, 232, 222], okna: [170, 200, 220], okna_od: 1.75 };
        return { L, len, v0, v1, at, jizda, cyklus, skryt, vz };
      });

      // poloha vozu 0 (vůz 1 je vždy na opačném konci lana): s = 0 dolní stanice, len horní
      const pos = (ln, t, night) => {
        if (night > 0.55) return 0;                            // v noci stojí dole (vůz 1 nahoře)
        const c = t % ln.cyklus;
        if (c < STANI_(ln)) return 0;
        if (c < STANI_(ln) + ln.jizda) return ln.len * sm((c - STANI_(ln)) / ln.jizda);
        if (c < 2 * STANI_(ln) + ln.jizda) return ln.len;
        return ln.len * (1 - sm((c - 2 * STANI_(ln) - ln.jizda) / ln.jizda));
      };
      const STANI_ = (ln) => (ln.cyklus / 2 - ln.jizda);

      // vůz: délka 8,5 m, šířka 2,4 m, výška 2,9 m; uhnutí do strany ve výhybně
      function car(ctx, view, ln, s, side, night) {
        const [x, y, ux, uy] = ln.at(s);
        const nx = -uy, ny = ux;
        let off = 0;
        if (s > ln.v0 - 6 && s < ln.v1 + 6) {
          const k = Math.min(1, (s - (ln.v0 - 6)) / 12, ((ln.v1 + 6) - s) / 12);
          off = side * 1.7 * sm(Math.max(0, k));
        }
        const cx = x + nx * off, cy = y + ny * off;
        const HL = 4.25, HW = 1.2, H = 2.9;
        const g = (sx, sy) => api.gz(sx, sy);
        const C = (a, b, h) => { const px = cx + ux * a + nx * b, py = cy + uy * a + ny * b; const z = g(cx + ux * a, cy + uy * a); return view.toScreen(...api.toImg(px, py, z + h)); };
        const faces = [];
        const box = (a0, a1, b0, b1, h0, h1, rgb, k = 1) => {
          const sides = [[ux, uy, [[a1, b0], [a1, b1]]], [-ux, -uy, [[a0, b1], [a0, b0]]], [nx, ny, [[a1, b1], [a0, b1]]], [-nx, -ny, [[a0, b0], [a1, b0]]]];
          for (const [fx, fy, [p, q]] of sides) if (fx + fy < 0.05) faces.push([[C(p[0], p[1], h0), C(q[0], q[1], h0), C(q[0], q[1], h1), C(p[0], p[1], h1)], lit(rgb, fx * SUNV[0] + fy * SUNV[1], k)]);
          faces.push([[C(a0, b0, h1), C(a1, b0, h1), C(a1, b1, h1), C(a0, b1, h1)], lit(rgb, SUNV[2], k)]);
        };
        const dk = night > 0.5 ? 0.45 : 1;
        const VZ = ln.vz;
        box(-HL, HL, -HW, HW, 0.3, 1.0, [62, 64, 70], dk);                  // podvozek
        box(-HL, HL, -HW, HW, 1.0, H - 0.5, VZ.skrin, dk);                  // skříň
        box(-HL + 0.3, HL - 0.3, -HW + 0.1, HW - 0.1, H - 0.5, H, VZ.strecha, dk); // střecha
        ctx.strokeStyle = 'rgba(20,24,28,0.55)'; ctx.lineWidth = 1;
        for (const [poly, fill] of faces) {
          ctx.fillStyle = fill; ctx.beginPath();
          poly.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // pásy na viditelných stěnách skříně (boky i čela): spodní barevný pás, okna, dekor
        const walls = [[nx, ny, (u, h) => C(-HL + u * 2 * HL, HW + 0.02, h)], [-nx, -ny, (u, h) => C(HL - u * 2 * HL, -HW - 0.02, h)],
                       [ux, uy, (u, h) => C(HL + 0.02, -HW + u * 2 * HW, h)], [-ux, -uy, (u, h) => C(-HL - 0.02, HW - u * 2 * HW, h)]]
          .filter(([fx, fy]) => fx + fy < 0.05);
        const quad = (W, u0, u1, h0, h1, col) => {
          const p = [W(u0, h0), W(u1, h0), W(u1, h1), W(u0, h1)];
          ctx.fillStyle = col; ctx.beginPath(); p.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill();
        };
        const rgb = (c, k = dk) => `rgb(${c.map((q) => Math.round(q * k)).join(',')})`;
        const okno = night > 0.45 ? 'rgb(255,214,140)' : rgb(VZ.okna);
        for (const [fx, fy, W] of walls) {
          const kk = dk * (0.62 + 0.42 * Math.max(0, fx * SUNV[0] + fy * SUNV[1])) / 0.88;
          if (VZ.pas) quad(W, 0, 1, VZ.pas[0], VZ.pas[1], rgb(VZ.pas[2], kk));
          const bok = Math.abs(fx * ux + fy * uy) < 0.5;
          if (bok) { const n = 4; for (let i = 0; i < n; i++) quad(W, 0.08 + i * 0.86 / n, 0.08 + (i + 0.8) * 0.86 / n, VZ.okna_od, H - 0.75, okno); }
          else quad(W, 0.15, 0.85, VZ.okna_od, H - 0.75, okno);
          if (VZ.dekor && bok) VZ.dekor.forEach((c, i) => quad(W, 0.12 + i * 0.09, 0.19 + i * 0.09, 1.25 + (i % 2) * 0.3, 1.55 + (i % 2) * 0.3, rgb(c, kk)));
        }
      }

      unsub = api.onFrame((ctx, view, t) => {
        if (view.sx <= 0.15) return;
        const night = view.night || 0;
        for (const ln of lines) {
          const s0 = pos(ln, t, night), s1 = ln.len - s0;
          const m = ln.at(ln.len / 2), [ix, iy] = api.toImg(m[0], m[1], api.gz(m[0], m[1]));
          if (!view.vis(ix, iy, ln.len * view.sx * 2 + 200)) continue;
          // vzdálenější vůz kreslit první (vyšší y obrazovky = blíž)
          const cars = [[s0, 1], [s1, -1]].map(([s, side]) => { const p = ln.at(s); return [s, side, api.toImg(p[0], p[1], api.gz(p[0], p[1]))[1]]; });
          cars.sort((a, b) => a[2] - b[2]);
          for (const [s, side] of cars) if (!ln.skryt(s)) car(ctx, view, ln, s, side, night);
        }
      }, { layer: 'world', priority: 2 });
    },
    onDestroy() { if (unsub) unsub(); unsub = null; },
  });
})();
