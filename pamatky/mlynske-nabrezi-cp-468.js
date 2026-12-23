// Mlýnské nábřeží 468, penzion (Nikolina) na skále nad severním koncem Mlýnské kolonády, u sochy sv. Bernarda.
// Lososově růžová omítka s bílými šambránami, kordony a nárožními lizénami, čtyři podlaží (přízemí do svahu), hřeben sever–jih
// (podle ortofota: světlejší západní a tmavší východní plocha), šedá plechová střecha. Na štítových stranách štít s malým
// stupněm u vrcholu, kulatým okulem a dvěma štíhlými bílými nárožními věžičkami s plochými stříškami (fotky Commons 01–03).
// Rámec G: počátek v JZ rohu, s na východ podél jižní štítové strany, t na sever, h nad nejnižším terénem u domu (východ, k promenádě).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1349.42, 1278.04), ANG = Math.atan2(1279.19 - 1278.04, 1357.42 - 1349.42);
  const W = 8.08, D = 11.8;
  const T0 = K.svet.sub(O[0], O[1], ANG, 0);
  let tmin = 0;
  for (const [s, t] of [[W + 1.2, 1], [W + 1.2, D / 2], [W + 1.2, D - 1], [W / 2, D + 1.2], [W / 2, -1.2], [-1.2, D / 2]]) tmin = Math.min(tmin, K.vyskaF(T0, s, t));
  const zs = Math.max(-1.2, tmin), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);
  const ter = (s, t) => K.vyskaF(G, s, t);

  const ZED = '#efbea5', BILA = '#f3ede6', SOKL = '#9b928b', SKLO = '#3b4552', STRECHA = '#5d636b', OPLECH = '#6d737a';
  const E = 10.6, V = 3.4;

  const P = [[0, 0], [W, 0], [W, D], [0, D]];
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, 3.25, 0.22, 0.08, BILA);                                  // kordon nad přízemím
  K.rimsa(G, P, 8.55, 0.25, 0.12, BILA);                                  // římsa pod horním podlažím
  K.rimsa(G, P, E - 0.35, 0.35, 0.3, K.sv(BILA, 0.97));                   // okapová římsa
  K.sedlo(G, 0, W, 0, D, E, V, STRECHA, { osa: 't', presah: 0.3, stit: false, tasky: false });

  // nárožní lizény
  const hr = K.hrany(G, P);
  for (const e of hr) K.pilastry(G, e.A, e.B, [0.28, e.L - 0.28], 0.56, 0.1, 0.5, E - 0.35, BILA);

  const RADY = [[1.0, 2.6], [3.9, 5.6], [6.5, 8.2], [9.0, 10.15]];
  for (const e of hr) {
    const stit = Math.abs(e.n[1]) > 0.9;
    const poz = stit ? [1.74, W / 2, W - 1.74] : [1.6, 4.3, 7.5, 10.2];
    const tz = Math.max(ter((e.A[0] + e.B[0]) / 2 + e.n[0] * 1.2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 1.2), ter(e.A[0] + e.n[0], e.A[1] + e.n[1]), ter(e.B[0] + e.n[0], e.B[1] + e.n[1]));
    const rady = RADY.map(([h0, h1], i) => (i === 0 ? [Math.max(h0, tz + 0.35), h1] : [h0, h1])).filter(([h0, h1]) => h1 - h0 > 1.0);
    K.okna(G, e.A, e.B, { pozice: poz, pocet: poz.length, sirka: 1.05, rady, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA });
    // nadokenní římsy v 1. patře
    for (const u of poz) {
      const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L], q = (k) => [e.A[0] + d[0] * k, e.A[1] + d[1] * k];
      K.profil(G, q(u - 0.75), q(u + 0.75), [[0, 5.9], [1.5, 5.9], [1.5, 6.08], [0, 6.08]], 0.14, BILA, { od: 0 });
    }
    if (!stit) continue;
    // štít se stupněm u vrcholu, okulus a dvě nárožní věžičky
    const k = 0.75, hs = E + V * (1 - k / (W / 2)) + 0.3;
    const prof = [[0, E - 0.05], [W, E - 0.05], [W, E + 0.25], [W / 2 + k, hs], [W / 2 + k, hs + 0.45], [W / 2 - k, hs + 0.45], [W / 2 - k, hs], [0, E + 0.25]];
    K.profil(G, e.A, e.B, prof, 0.45, ZED, { od: -0.05 });
    K.lem(G, e.A, e.B, [[0.9, E + 0.25 + (hs - E - 0.25) * 0.9 / (W / 2 - k)], [W / 2 - k, hs], [W / 2 - k, hs + 0.45], [W / 2 + k, hs + 0.45], [W / 2 + k, hs], [W - 0.9, E + 0.25 + (hs - E - 0.25) * 0.9 / (W / 2 - k)]], OPLECH, 0.12, 0.6, 0.35);
    K.okna(G, e.A, e.B, { pozice: [W / 2], pocet: 1, sirka: 0.55, rady: [[E + 1.45, E + 2.0]], oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.42 });
    const d = [(e.B[0] - e.A[0]) / e.L, (e.B[1] - e.A[1]) / e.L];
    for (const u of [0.42, W - 0.42]) {
      const s = e.A[0] + d[0] * u - e.n[0] * 0.38, t = e.A[1] + d[1] * u - e.n[1] * 0.38;
      K.jehlan(G, s, t, 0.08, 0.5, 7.9, 8.6, 6, BILA, { buf: 'X' });          // krakorec
      K.valec(G, s, t, 0.5, 8.6, E + 1.55, 6, BILA);
      K.valec(G, s, t, 0.6, E + 1.55, E + 1.72, 6, OPLECH);
      K.jehlan(G, s, t, 0.55, 0.05, E + 1.72, E + 2.05, 6, OPLECH, { buf: 'X' });
    }
  }
  K.stromyPryc(G, W / 2, D / 2, 6.5);                                     // stromy z dat stojící v půdorysu domu
  // komín
  K.box(G, 5.3, 6.0, 7.6, 8.3, E + 1.2, E + 3.9, ZED, { top: '#4e4a45' });
}
