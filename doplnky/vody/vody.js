// Doplněk „Názvy vod“: názvy rybníků, nádrží a jezer uprostřed plochy a názvy řek a potoků podél toku, modrou kurzívou
// jako na běžných mapách. Větší vody se ukážou dřív (při větším oddálení), malé rybníky a potoky až zblízka.
// Popisek toku má pevné místo na řece (mění se jen s přiblížením, ne při posunu mapy) a ukáže se jen tam, kde je řeka
// v celé délce popisku vidět – ne přes les (maska korun z ortofota, overlay_hook), stromy ani domy (api.isHidden). Řídí se přepínačem Popisky; popisky se nepřekrývají.
(() => {
  const ID = 'vody';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  const offs = [];
  const $ = (id) => document.getElementById(id);
  const BARVA = '#cfe9ff', OBRYS = 'rgba(14,38,66,0.9)';
  const FONT = (fs) => `italic 600 ${fs}px system-ui, "Segoe UI", sans-serif`;

  // od jakého přiblížení (view.sx) a jak velkým písmem
  const prah = (m2) => (m2 >= 40000 ? 0.04 : m2 >= 8000 ? 0.1 : m2 >= 2000 ? 0.2 : 0.32);
  const pismo = (m2) => (m2 >= 40000 ? 15 : m2 >= 8000 ? 13 : 12);

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D) return;
      const mer = document.createElement('canvas').getContext('2d');
      const sirka = (n, fs) => { mer.font = FONT(fs); return mer.measureText(n).width; };
      const MPP = api.getCam().mpp || 1;                     // metrů na pixel obrázku
      const P = (D.plochy || []).map((p) => {
        const w = p.ll ? api.latLonToWorld(p.ll[0], p.ll[1]) : null;
        return { ...p, w };
      });
      // toky: body ve světě (x, y, z hladiny) a obrázku, vzdálenost podél toku v metrech
      const T = (D.toky || []).map((t) => ({
        ...t, fs: t.reka ? 14 : 12,
        cary: t.cary.map((c) => {
          const b = c.map(([la, lo, les]) => { const [x, y] = api.latLonToWorld(la, lo), z = api.gz(x, y) + 0.3, im = api.toImg(x, y, z); return { x, y, z, ix: im[0], iy: im[1], les: les === 1 }; });
          const s = [0]; for (let i = 1; i < b.length; i++) s.push(s[i - 1] + Math.hypot(b[i].x - b[i - 1].x, b[i].y - b[i - 1].y));
          return { b, s, L: s[s.length - 1] };
        }),
      }));
      const na = (c, d) => {                                   // bod toku ve vzdálenosti d metrů
        let i = 1; while (i < c.s.length - 1 && c.s[i] < d) i++;
        const f = Math.max(0, Math.min(1, (d - c.s[i - 1]) / ((c.s[i] - c.s[i - 1]) || 1))), A = c.b[i - 1], B = c.b[i];
        const x = A.x + (B.x - A.x) * f, y = A.y + (B.y - A.y) * f, z = A.z + (B.z - A.z) * f, im = api.toImg(x, y, z);
        return { x, y, z, ix: im[0], iy: im[1], les: A.les || B.les };   // les = za korunami lesa (z podkladu mapy)
      };

      const text = (ctx, n, x, y, fs, a = 0) => {
        ctx.save(); ctx.translate(x, y); if (a) ctx.rotate(a);
        ctx.font = FONT(fs); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = OBRYS; ctx.strokeText(n, 0, 0);
        ctx.fillStyle = BARVA; ctx.fillText(n, 0, 0);
        ctx.restore();
      };
      const volno = (boxy, b) => boxy.every((o) => b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]);

      // Pevná místa popisků: kandidáti po celých násobcích kroku (metry podél toku); krok závisí jen na přiblížení,
      // takže při posunu mapy zůstává popisek na stejném místě řeky. Výsledek kontroly (rovný a viditelný kus) se pamatuje.
      const VID = new Map();
      let sezona = null;
      function kandidat(t, ci, c, d, delka) {
        const key = `${t.n}|${ci}|${d}|${Math.round(delka)}`;
        let r = VID.get(key);
        if (r) return r;
        const p0 = na(c, d - delka / 2), p1 = na(c, d + delka / 2), L = Math.hypot(p1.ix - p0.ix, p1.iy - p0.iy);
        r = { ok: false };
        if (L > 1e-6) {
          const nx = -(p1.iy - p0.iy) / L, ny = (p1.ix - p0.ix) / L;
          let ok = true;
          for (let k = 0; k <= 10 && ok; k++) {
            const q = na(c, d - delka / 2 + delka * k / 10);
            if (Math.abs((q.ix - p0.ix) * nx + (q.iy - p0.iy) * ny) > L * 0.12) ok = false;   // řeka se tu stáčí
            else if (q.les || api.isHidden(q.x, q.y, q.z)) ok = false;                         // řeka za lesem, stromem nebo domem
          }
          if (ok) {
            let a = Math.atan2(p1.iy - p0.iy, p1.ix - p0.ix); if (a > Math.PI / 2) a -= Math.PI; if (a < -Math.PI / 2) a += Math.PI;
            r = { ok: true, ix: (p0.ix + p1.ix) / 2, iy: (p0.iy + p1.iy) / 2, a };
          }
        }
        VID.set(key, r);
        return r;
      }

      offs.push(api.onFrame((ctx, view) => {
        if (!$('l-labels')?.checked) return;
        const sez = api.getEnvironment().season;
        if (sez !== sezona) { sezona = sez; VID.clear(); P.forEach((p) => { delete p.skryto; }); }   // v zimě jiné stromy
        const boxy = [], cw = view.cw || innerWidth, ch = view.ch || innerHeight, M = 30;
        const naObr = (x, y) => x > M && y > M && x < cw - M && y < ch - M;
        ctx.save();
        // 1) vodní plochy (od největší); střed plochy nesmí být za stromem nebo domem
        for (const p of P) {
          if (view.sx < prah(p.m2) || !view.vis(p.img[0], p.img[1], 0)) continue;
          if (p.w) {
            if (p.skryto === undefined) p.skryto = api.isHidden(p.w[0], p.w[1], api.gz(p.w[0], p.w[1]) + 0.3);
            if (p.skryto) continue;
          }
          const [x, y] = view.toScreen(p.img[0], p.img[1]), fs = pismo(p.m2), w = sirka(p.n, fs);
          const b = [x - w / 2 - 3, y - fs / 2 - 3, x + w / 2 + 3, y + fs / 2 + 3];
          if (!naObr(x, y) || !volno(boxy, b)) continue;
          text(ctx, p.n, x, y, fs); boxy.push(b);
        }
        // 2) toky: krok mezi kandidáty je mocnina dvou metrů (na obrazovce aspoň ~450 px), mění se jen se zoomem
        const mNaPx = MPP / view.sx;
        for (const t of T) {
          if (view.sx < (t.reka ? 0.06 : 0.2)) continue;
          const w = sirka(t.n, t.fs), delka = (w + 16) * mNaPx;
          const krok = 2 ** Math.ceil(Math.log2(Math.max(delka * 1.3, 450 * mNaPx)));
          t.cary.forEach((c, ci) => {
            for (let d = Math.ceil(delka / 2 / krok) * krok; d < c.L - delka / 2; d += krok) {
              const q = na(c, d), [sx0, sy0] = view.toScreen(q.ix, q.iy);
              if (!naObr(sx0, sy0)) continue;
              const r = kandidat(t, ci, c, d, delka);
              if (!r.ok) continue;
              const [x, y] = view.toScreen(r.ix, r.iy), rr = w / 2 + 4, sa = Math.abs(Math.sin(r.a)), ca = Math.abs(Math.cos(r.a));
              const b = [x - rr * ca - t.fs / 2, y - rr * sa - t.fs / 2, x + rr * ca + t.fs / 2, y + rr * sa + t.fs / 2];
              if (!naObr(x - rr * ca, y) || !naObr(x + rr * ca, y) || !volno(boxy, b)) continue;
              text(ctx, t.n, x, y, t.fs, r.a); boxy.push(b);
            }
          });
        }
        ctx.restore();
      }, { layer: 'top', priority: 1 }));
    },
    onDestroy() { offs.forEach((f) => f()); offs.length = 0; },
  });
})();
