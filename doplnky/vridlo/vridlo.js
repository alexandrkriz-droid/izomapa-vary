// Doplněk „Gejzír Vřídla“: pára z gejzíru stoupá z vrcholu skleněného jehlanu Vřídelní kolonády a unáší ji vítr;
// sílí v rytmu výronů. Samotný proud (~12 m) je v hale pod střechou, z pohledu mapy ho vidět není.
// Pára je výraznější v zimě a za šera, večer ji zespodu prosvětluje teplé světlo haly.
// Kreslí se bez stavu: poloha každé částice plyne jen z času, takže nic neroste v paměti.
// Data: assets/doplnky/vridlo.json → { gejzir: [lat, lon], vyska_proudu, strecha, pruduch } (metry nad terénem).
(() => {
  const ID = 'vridlo';
  const Izomapa = window.Izomapa;
  if (!Izomapa) return;
  let unsub = null;
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  Izomapa.registerPlugin(ID, {
    onInit(api) {
      const D = api.getPluginData(ID);
      if (!D || !D.gejzir) return;
      const [X, Y] = api.latLonToWorld(D.gejzir[0], D.gejzir[1]);
      const G = api.gz(X, Y);
      const TOP = D.pruduch || 26.5;
      const img = (dx, dy, h) => api.toImg(X + dx, Y + dy, G + h);
      const base = img(0, 0, 0), m1 = img(0, 0, 1);
      const PXM = Math.abs(base[1] - m1[1]) || 1;            // pixelů obrázku na metr výšky
      const NP = 46, LIFE = 9;                               // částice páry: počet, životnost (s)

      unsub = api.onFrame((ctx, view, t) => {
        if (view.sx <= 0.12 || !view.vis(base[0], base[1], 400)) return;
        const q = Math.max(1, Math.round(view.sx * 0.9));     // velikost „pixelu“ ve stylu mapy
        const S = (p) => view.toScreen(p[0], p[1]);
        const snap = (v) => Math.round(v / q) * q;
        const night = view.night || 0;
        const cold = view.season === 'winter' ? 1 : view.season === 'autumn' || view.season === 'spring' ? 0.7 : 0.45;

        // výrony Vřídla (proud do ~12 m je v hale pod střechou, z mapy vidět není) – pára sílí v rytmu výronů
        const puls = 0.8 + 0.12 * Math.sin(t * 1.7) + 0.08 * Math.sin(t * 4.3 + 1.1);

        // 2) pára z vrcholu jehlanu: stoupá, roste, slábne, unáší ji vítr
        const wnd = view.wind || { dx: 0.7, dy: -0.35, strength: 0.6 };
        const ws = Math.min(1.6, wnd.strength ?? 0.6);
        const top = S(img(0, 0, TOP));
        const alpha0 = (0.16 + 0.22 * cold) * (1 + 0.4 * night) * puls;
        for (let i = 0; i < NP; i++) {
          const age = ((t + rnd(i) * LIFE) % LIFE) / LIFE;       // 0..1
          const rise = (0.3 + 22 * age) * PXM * view.sx;            // stoupání (m → obrazovka)
          const drift = (1.5 + 14 * age * age) * ws * PXM * view.sx;
          const wob = Math.sin(t * 0.8 + i * 1.7) * (1 + 3 * age) * PXM * view.sx * 0.4;
          const x = top[0] + wnd.dx * drift + wob + (rnd(i + 7) - 0.5) * 1.6 * PXM * view.sx;
          const y = top[1] - rise + wnd.dy * drift;
          const rad = (0.9 + 6 * age) * PXM * view.sx;
          const a = alpha0 * Math.sin(Math.PI * Math.min(1, age * 1.15)) * (1 - age * 0.6);
          if (a < 0.01) continue;
          const lit = night > 0.4 ? Math.min(1, (night - 0.4) * 2) * (1 - age) : 0;   // večer zespodu teplé světlo
          const r0 = Math.round(236 + 14 * lit), g0 = Math.round(240 - 12 * lit), b0 = Math.round(244 - 50 * lit);
          const dim = night > 0.5 ? 0.55 + 0.45 * (1 - night) + 0.4 * lit : 1;
          ctx.fillStyle = `rgba(${Math.round(r0 * dim)},${Math.round(g0 * dim)},${Math.round(b0 * dim)},${a.toFixed(3)})`;
          // „pixelový“ obláček: kříž ze dvou obdélníků
          const R = Math.max(q, snap(rad));
          ctx.fillRect(snap(x - R), snap(y - R / 2), 2 * R, R);
          ctx.fillRect(snap(x - R / 2), snap(y - R), R, 2 * R);
        }
      }, { layer: 'world', priority: 1 });
    },
    onDestroy() { if (unsub) unsub(); unsub = null; },
  });
})();
