// Doplněk „Názvy vod“: názvy rybníků, nádrží a jezer uprostřed plochy a názvy řek a potoků podél toku, modrou kurzívou
// jako na běžných mapách. Větší vody se ukážou dřív (při větším oddálení), malé rybníky a potoky až zblízka.
// Řídí se přepínačem Popisky; popisky se navzájem nepřekrývají.
(() => {
  const ID = 'vody';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const BARVA = '#cfe9ff', OBRYS = 'rgba(14,38,66,0.9)';

  // od jakého přiblížení (view.sx) a jak velkým písmem
  const prah = (m2) => (m2 >= 40000 ? 0.04 : m2 >= 8000 ? 0.1 : m2 >= 2000 ? 0.2 : 0.32);
  const pismo = (m2) => (m2 >= 40000 ? 15 : m2 >= 8000 ? 13 : 12);

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D) return;
      const P = D.plochy || [];
      const T = (D.toky || []).map((t) => ({
        ...t,
        cary: t.cary.map((c) => { const s = [0]; for (let i = 1; i < c.length; i++) s.push(s[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); return { c, s }; }),
      }));

      const text = (ctx, n, x, y, fs, a = 0) => {
        ctx.save(); ctx.translate(x, y); if (a) ctx.rotate(a);
        ctx.font = `italic 600 ${fs}px system-ui, "Segoe UI", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = OBRYS; ctx.strokeText(n, 0, 0);
        ctx.fillStyle = BARVA; ctx.fillText(n, 0, 0);
        const w = ctx.measureText(n).width; ctx.restore();
        return w;
      };
      const volno = (boxy, b) => boxy.every((o) => b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]);

      offs.push(api.onFrame((ctx, view) => {
        if (!$('l-labels')?.checked) return;
        const boxy = [];
        ctx.save();
        // 1) vodní plochy (od největší)
        for (const p of P) {
          if (view.sx < prah(p.m2) || !view.vis(p.img[0], p.img[1], 0)) continue;
          const [x, y] = view.toScreen(p.img[0], p.img[1]), fs = pismo(p.m2);
          ctx.font = `italic 600 ${fs}px system-ui, "Segoe UI", sans-serif`;
          const w = ctx.measureText(p.n).width, b = [x - w / 2 - 3, y - fs / 2 - 3, x + w / 2 + 3, y + fs / 2 + 3];
          if (!volno(boxy, b)) continue;
          text(ctx, p.n, x, y, fs); boxy.push(b);
        }
        // 2) toky: popisek natočený podél čáry tam, kde je tok na obrazovce, nejvýš každých ~480 px
        for (const t of T) {
          if (view.sx < (t.reka ? 0.06 : 0.2)) continue;
          const fs = t.reka ? 14 : 12, krok = 24 / view.sx, odstup = 480 / view.sx;
          ctx.font = `italic 600 ${fs}px system-ui, "Segoe UI", sans-serif`;
          const w = ctx.measureText(t.n).width;
          for (const { c, s } of t.cary) {
            const L = s[s.length - 1]; if (L * view.sx < w * 1.6) continue;          // úsek kratší než popisek
            let posledni = -1e9;                                                   // popisek tam, kde je tok vidět, nejvýš jednou za ~480 px obrazovky
            for (let d = w / view.sx; d < L - w / view.sx; d += krok) {
              if (d - posledni < odstup) continue;
              let i = 1; while (i < s.length - 1 && s[i] < d) i++;
              const f = (d - s[i - 1]) / ((s[i] - s[i - 1]) || 1);
              const ix = c[i - 1][0] + (c[i][0] - c[i - 1][0]) * f, iy = c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f;
              const [sx0, sy0] = view.toScreen(ix, iy);
              if (sx0 < 60 || sy0 < 60 || sx0 > (view.cw || innerWidth) - 60 || sy0 > (view.ch || innerHeight) - 60) continue;
              // směr z okolí ±w/2 podél čáry (hladší než jeden úsek)
              const k = (dd) => { let j = 1; while (j < s.length - 1 && s[j] < dd) j++; return c[j]; };
              const A = k(d - w / view.sx / 2), B = k(d + w / view.sx / 2);
              let a = Math.atan2(B[1] - A[1], B[0] - A[0]); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI;
              const [x, y] = view.toScreen(ix, iy), r = w / 2 + 4;
              const b = [x - r, y - r * Math.abs(Math.sin(a)) - fs / 2, x + r, y + r * Math.abs(Math.sin(a)) + fs / 2];
              if (!volno(boxy, b)) continue;
              text(ctx, t.n, x, y, fs, a); boxy.push(b); posledni = d;
            }
          }
        }
        ctx.restore();
      }, { layer: 'top', priority: 1 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
