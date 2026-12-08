// Vila Silva (Petra Velikého 974, Westend): secesně-historizující vila, lososová omítka s okrovými šambránami a římsami,
// kamenné podnoží, červené taškové střechy. Na jižním nároží válcová věž s vysokou zvonovou (špičatou) helmicí, k JZ velký
// štít se skupinou půlkruhových oken v podkroví, k ulici (JV) dvoupatrové dřevěné verandy natřené červenohnědě s oblouky a nad
// nimi velké půlkruhové okno, na západním nároží štíhlá věžička. Modelář: modelar-j.
// Podle fotek z Commons (03 od Z, 08 průčelí k ulici od JV, 01/05/07 od ulice, 02/06 věž, 09 pohlednice ~1900), ortofota
// a laseru (medián 17,9 m, p90 21,6 m, max 23,0 m). Rámec K.F: +s = SV, −s = JZ (k divákovi), +t = SZ, −t = JV (ulice).
export default function (M, K) {
  const F = K.F;
  const ZED = '#eac2a2', OKR = '#d2955a', DEK = '#e4b07a', SOKL = '#8e8473', TASKY = '#a9533b', TASKY2 = '#9a4a35';
  const SKLO = '#48505a', RAM = '#5a2a22', DREVO = '#7d3128', DREVO2 = '#6a2a23';
  const E = 13.0;
  const R = [[2.4, 4.4], [5.9, 7.9], [9.4, 11.4]];                 // přízemí na podnoží, 1. a 2. patro; 3. patro ve štítech
  const P = K.pudorys(0, F, 0.3);
  const usek = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };
  const okno = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.15, rady, sklo: SKLO, ram: o.ram === undefined ? OKR : o.ram, ramS: 0.14, pricle: RAM, parapet: o.parapet ?? true, od: o.od ?? 0.05, oblouk: o.oblouk, sviti: 0.3 });
  const balkonek = (A, B, u, w, h) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, u), ang);
    K.box(G, -w / 2, w / 2, -0.7, 0, h - 0.25, h, DEK);
    K.balustrada(G, [-w / 2, -0.62], [w / 2, -0.62], h, 0.9, '#2c2e30', { krok: 0.16, sokl: false });
  };

  // ===== 1) hmota =====
  K.hranol(F, P, K.dno, 1.8, SOKL, { vicko: false });
  K.hranol(F, P, 1.8, E, ZED, { vicko: false });
  K.rimsa(F, P, 1.7, 0.2, 0.12, DEK);
  K.rimsa(F, P, 5.2, 0.25, 0.1, OKR);
  K.rimsa(F, P, 8.7, 0.2, 0.08, OKR);
  K.rimsa(F, P, E - 0.4, 0.4, 0.4, OKR);
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0 || e.soused > 0.5) continue;
    const n = Math.max(1, Math.round(e.L / 2.9)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const vid = e.divak > -0.2, w = e.L < 3.2 ? Math.min(1.0, e.L * 0.45) : 1.15;
    okno(e.A, e.B, poz, R, { w, ram: vid ? OKR : null, parapet: vid });
    if (e.L > 3) K.okna(F, e.A, e.B, { pozice: poz, pocet: n, sirka: w * 0.7, rady: [[0.5, 1.3]], sklo: SKLO, ram: null, parapet: false, sviti: 0.1 });
    if (vid && e.L > 4.5) for (const h of [R[1][0] - 0.1, R[2][0] - 0.1]) balkonek(e.A, e.B, poz[0], 1.6, h);
  }

  // ===== 2) střechy: valbová hlavní, příčné štíty k JZ, JV a SZ =====
  K.sedlo(F, -10.6, 11.5, -9.2, 8.9, E, 9.2, TASKY, { valba: [6, 6], presah: 0.5, stit: false });
  const stit = (A, B, v, nOken) => {                                  // štítová zeď s okrovým lemem a půlkruhovými okny
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    K.stit(F, A, B, E - 0.1, v, ZED, 'troj', { tl: 0.4, od: -0.2, lem: OKR });
    const poz = Array.from({ length: nOken }, (_, i) => L / 2 + (i - (nOken - 1) / 2) * 1.15);
    okno(A, B, poz, [[E + 0.5, E + 2.1]], { w: 0.75, oblouk: 'pul', parapet: false, od: 0.25 });
    K.okna(F, A, B, { pozice: [L / 2], pocet: 1, sirka: nOken * 1.15 + 0.4, rady: [[E + 0.1, E + 0.3]], sklo: OKR, ram: null, parapet: false, sviti: 0, od: 0.25 });
    okno(A, B, [L / 2], [[E + v * 0.62, E + v * 0.62 + 0.6]], { w: 0.5, oblouk: 'pul', parapet: false, od: 0.25 });
  };
  // JZ: velký štít nad rizalitem (−s)
  K.sedlo(F, -12.45, -2.0, -5.32, 2.6, E, 8.6, TASKY, { presah: 0.45, stit: false });
  stit([-12.45, 2.6], [-12.45, -5.32], 8.6, 4);
  // JV k ulici: štít nad verandami
  K.sedlo(F, -6.0, 2.0, -9.9, 0, E, 7.0, TASKY, { osa: 't', presah: 0.45, stit: false });
  stit([-6.0, -9.88], [2.0, -9.88], 7.0, 3);
  // SZ: menší štít
  K.sedlo(F, -4.0, 4.0, 0, 9.85, E, 6.5, TASKY, { osa: 't', presah: 0.45, stit: false });
  stit([4.0, 9.85], [-4.0, 9.85], 6.5, 3);
  // vikýře a komíny
  K.vikyr(F, 7.5, -8.4, 0 + Math.PI, 1.4, 1.5, E + 0.6, 1.6, ZED, TASKY2, { ram: OKR });
  K.vikyr(F, 7.5, 8.2, 0, 1.4, 1.5, E + 0.6, 1.6, ZED, TASKY2, { ram: OKR });
  for (const [s, t] of [[1.5, -3.0], [-6.5, 4.5], [6.0, 2.5]]) K.box(F.sub(s, t), -0.4, 0.4, -0.45, 0.45, E + 4, E + 8.6, '#e2dbd2', { top: '#4b4643' });

  // ===== 3) JV průčelí: dřevěné verandy (přízemí a 1. patro) s oblouky, nad nimi velké půlkruhové okno =====
  {
    const A = [-6.13, -9.88], B = [1.46, -9.84], L = 7.6, hl = 2.2;   // vnějšek −t
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...A, ang);   // v G: s podél zdi, t < 0 ven
    K.box(G, -0.1, L + 0.1, -hl, 0, K.dno, 1.8, SOKL, { top: '#b7ad9d' });
    for (const [h0, h1] of [[1.8, 5.2], [5.2, 8.7]]) {
      for (const u of [0.15, L / 3, 2 * L / 3, L - 0.15]) K.box(G, u - 0.17, u + 0.17, -hl, -hl + 0.34, h0, h1, DREVO);
      K.box(G, -0.1, L + 0.1, -hl - 0.05, 0, h1 - 0.35, h1, DREVO2);
      for (let k = 0; k < 3; k++) {                                     // oblouky mezi sloupky
        const a = k * L / 3 + 0.17, b = (k + 1) * L / 3 - 0.17, m = 6;
        for (let i = 0; i < m; i++) {
          const x0 = a + (b - a) * i / m, x1 = a + (b - a) * (i + 1) / m, f = (x) => Math.sin(Math.PI * (x - a) / (b - a));
          K.quad('X', F.sub(...A, ang), [x0, -hl, h1 - 0.35 - 0.7 * f(x0)], [x1, -hl, h1 - 0.35 - 0.7 * f(x1)], [x1, -hl, h1 - 0.35], [x0, -hl, h1 - 0.35], DREVO);
        }
      }
      K.balustrada(G, [L, -hl + 0.15], [0, -hl + 0.15], h0, 1.0, DREVO, { krok: 0.28 });
    }
    // okna verand (prosklení v 1. patře), dveře v přízemí
    okno(A, B, [L / 6, L / 2, 5 * L / 6], [R[0], R[1]], { w: 1.6, ram: DREVO2, parapet: false });
    // terasa nad verandou s balustrádou, velké půlkruhové okno nad ní
    K.box(G, -0.1, L + 0.1, -hl - 0.1, 0, 8.7, 8.95, DREVO2);
    K.balustrada(G, [L, -hl + 0.1], [0, -hl + 0.1], 8.95, 0.95, DREVO, { krok: 0.24 });
    K.okna(F, A, B, { pozice: [L * 0.62], pocet: 1, sirka: 3.6, rady: [[9.0, 10.9]], oblouk: 'pul', sklo: SKLO, ram: OKR, ramS: 0.2, pricle: '#2a2a2c', parapet: false, od: 0.06 });
  }

  // ===== 4) věž na jižním nároží: válec nad podnožím, zvonová helmice se špicí =====
  {
    const s = -10.7, t = -7.8, r = 2.45, H1 = E + 3.2;
    const O = Array.from({ length: 14 }, (_, i) => [s + Math.cos(i / 14 * Math.PI * 2) * r, t + Math.sin(i / 14 * Math.PI * 2) * r]);
    K.hranol(F, O, K.dno, 1.8, SOKL, { vicko: false });
    K.hranol(F, O, 1.8, H1, ZED, { vicko: false });
    for (const h of [5.2, 8.7]) K.rimsa(F, O, h, 0.25, 0.12, OKR);
    K.rimsa(F, O, E - 0.4, 0.4, 0.25, OKR);
    K.rimsa(F, O, H1 - 0.45, 0.45, 0.35, OKR);
    K.hrany(F, O).forEach((e, i) => {
      if (e.n[0] > 0.3 && e.n[1] > 0.3) return;                       // do domu
      if (i % 2 === 0) okno(e.A, e.B, [e.L / 2], R, { w: 0.85 });
      if (i % 3 === 0) okno(e.A, e.B, [e.L / 2], [[E + 0.9, E + 1.7]], { w: 0.6, oblouk: 'pul', parapet: false });
    });
    // zvonová helmice: rozšířená pata, prohnutý kužel, štíhlá špice s makovicí
    K.rotace(F, s, t, H1, [[r + 0.45, 0], [r * 0.98, 0.9], [r * 0.72, 2.6], [r * 0.45, 4.8], [r * 0.2, 7.0], [0.1, 8.4], [0.01, 8.6]], 14, TASKY, { rot: 0 });
    K.koule(F, s, t, H1 + 8.3, 0.22, '#4c5357');
    K.box(F.sub(s, t), -0.05, 0.05, -0.05, 0.05, H1 + 8.7, H1 + 10.2, '#4c5357');
  }
  // štíhlá věžička na západním nároží (zkosený roh)
  {
    const s = -10.4, t = 8.0, r = 1.25, H1 = E + 1.6;
    K.jehlan(F, s, t, r, r, E - 0.3, H1, 8, ZED, { buf: 'X', rot: Math.PI / 8 });
    K.rimsa(F, Array.from({ length: 8 }, (_, i) => [s + Math.cos(Math.PI / 8 + i / 8 * Math.PI * 2) * r, t + Math.sin(Math.PI / 8 + i / 8 * Math.PI * 2) * r]), H1 - 0.3, 0.3, 0.2, OKR);
    K.jehlan(F, s, t, r + 0.3, 0.01, H1, H1 + 5.0, 8, TASKY2, { rot: Math.PI / 8 });
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, H1 + 4.8, H1 + 5.8, '#4c5357');
  }
}
