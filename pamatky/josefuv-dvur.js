// Josefův Dvůr, Jimlíkov 56 a 64 (Nová Role). Modelář: modelar-27b. Podle Alexových fotek (fotky/josefuv-dvur, 4 snímky),
// ortofota ČÚZK; laser DMP 1G domy nemá (jsou novější). Severně bílý dvoupodlažní dům (Jimlíkov 64) s nízkou sedlovou
// střechou, hnědými okny a hnědými vraty na západní straně k bráně; jižně oranžový přízemní dům (Jimlíkov 56) s tmavou
// taškovou střechou, valbou na západě a štítem s přesahem na východě; na východě dřevěný zahradní domek, na jihovýchodě
// dlouhá stodola / stáj podle ortofota (dvě barvy střechy). Nápis „Josefův dvůr“ a cedule vynechány.
// oba bez budov v datech (polohy z ortofota posunuté o ~1,5 m k SZ jako obrysy domů v datech).
// Rámce: každý dům vlastní rámec podle nejdelší hrany půdorysu z dat (s podél, t napříč).
export default function (M, K) {
  const D = K.dno;
  const ZED = '#e9e5dc', SOKL = '#7f7c77', HNEDA = '#6a4a32', STR = '#45413f', STR2 = '#9a9a96', SKLO = '#39424d', RAM = '#f4f2ec', DREVO = '#7a5a3e';

  // rámec a obdélník budovy z dat
  const ramBudovy = (b) => {
    const p = b.p; let best = 0, a = 0;
    for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], L = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); if (L > best) { best = L; a = Math.atan2(q[1] - p[i][1], q[0] - p[i][0]); } }
    const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
    const G = K.ramec(cx, cy, M.g, a), st = p.map(([x, y]) => G.st(x, y));
    const s0 = Math.min(...st.map((q) => q[0])), s1 = Math.max(...st.map((q) => q[0])), t0 = Math.min(...st.map((q) => q[1])), t1 = Math.max(...st.map((q) => q[1]));
    return { G: G.sub((s0 + s1) / 2, (t0 + t1) / 2), L: (s1 - s0) / 2, W: (t1 - t0) / 2 };
  };
  const dum = (G, L, W, E) => {
    const R = [[-L, -W], [L, -W], [L, W], [-L, W]];
    K.hranol(G, R, D, 0.5, SOKL, { vicko: false });
    K.hranol(G, R, 0.5, E, ZED, { vicko: false });
    return R;
  };
  const okna = (G, A, B, n, rady, w = 1.2) => K.okna(G, A, B, { pocet: n, okraj: 1.4, sirka: w, rady, sklo: SKLO, ram: RAM, ramS: 0.08, parapet: true, sviti: 0.3, od: 0.04 });
  const strana = (G, L, W, E, rady) => {                       // okna na všech čtyřech stranách podle délky
    const R = [[-L, -W], [L, -W], [L, W], [-L, W]];
    for (let i = 0; i < 4; i++) { const A = R[i], B = R[(i + 1) % 4], d = Math.hypot(B[0] - A[0], B[1] - A[1]); okna(G, A, B, Math.max(1, Math.round(d / 3.4)), rady); }
  };

  // domy z dat: severnější = Jimlíkov 64, jižnější = Jimlíkov 56
  const cy = (b) => b.p.reduce((s, q) => s + q[1], 0) / b.p.length;
  const [sever, jih] = M.budovy.length > 1 ? (cy(M.budovy[0]) > cy(M.budovy[1]) ? [M.budovy[0], M.budovy[1]] : [M.budovy[1], M.budovy[0]]) : [null, M.budovy[0]];

  // dům 56 (jih): oranžový přízemní dům, tmavá taškový střecha – na západě valba, na východě štít s velkým přesahem; jižní přístavek
  { const { G, L, W } = ramBudovy(jih), E = 3.0, OR = '#d9824a';
    const R = [[-L, -W], [L, -W], [L, W], [-L, W]];
    K.hranol(G, R, D, 0.45, SOKL, { vicko: false });
    K.hranol(G, R, 0.45, E, OR, { vicko: false });
    const okno = (A, B, n, w = 1.2) => K.okna(G, A, B, { pocet: n, okraj: 1.3, sirka: w, rady: [[1.0, 2.3]], sklo: SKLO, ram: HNEDA, ramS: 0.1, parapet: true, sviti: 0.3, od: 0.04 });
    okno(R[0], R[1], 5); okno(R[2], R[3], 5); okno(R[1], R[2], 2, 0.9); okno(R[3], R[0], 2, 0.9);
    // valba na západním konci (konec s, který míří víc na západ)
    const zapadKladne = Math.cos(G.a) < 0, val = zapadKladne ? [0, W] : [W, 0];
    K.sedlo(G, -L, L, -W, W, E, 3.2, STR, { valba: val, presah: 0.7, stit: OR });
    // přístavek na jižní straně
    const tj = Math.sin(G.a + Math.PI / 2) < 0 ? W : -W, sg = Math.sign(tj);
    const t0 = Math.min(tj, tj + sg * 3.8), t1 = Math.max(tj, tj + sg * 3.8);
    K.box(G, -4.2, 4.2, t0, t1, D, 0.45, SOKL); K.box(G, -4.2, 4.2, t0, t1, 0.45, 2.8, OR);
    K.sedlo(G, -4.2, 4.2, t0, t1, 2.8, 1.3, STR, { presah: 0.4, stit: OR });
    const okr = sg > 0 ? [[4.2, t1], [-4.2, t1]] : [[-4.2, t0], [4.2, t0]];
    K.okna(G, okr[0], okr[1], { pocet: 2, okraj: 1.6, sirka: 1.6, rady: [[0.9, 2.3]], sklo: SKLO, ram: HNEDA, ramS: 0.1, parapet: false, sviti: 0.3, od: 0.04 });
    K.box(G, L * 0.35, L * 0.35 + 0.6, -0.9, -0.3, E + 2.0, E + 4.2, '#a0553a', { top: '#3a3a3a' }); }

  // dům 64 (sever): bílý dvoupodlažní dům „Josefův dvůr“, nízká sedlová střecha s hřebenem sever–jih, hnědá okna a vrata
  if (sever) { const { G, L, W } = ramBudovy(sever), E = 6.0, BILA = '#f0eeea';
    const R = [[-L, -W], [L, -W], [L, W], [-L, W]];
    K.hranol(G, R, D, 0.35, SOKL, { vicko: false });
    K.hranol(G, R, 0.35, E, BILA, { vicko: false });
    const osaS = Math.abs(Math.sin(G.a)) > Math.abs(Math.cos(G.a));       // s míří víc k severu -> hřeben podél s
    const okno = (A, B, n, w, r) => K.okna(G, A, B, { pocet: n, okraj: 1.5, sirka: w, rady: r, sklo: SKLO, ram: HNEDA, ramS: 0.1, parapet: true, sviti: 0.3, od: 0.04 });
    for (let i = 0; i < 4; i++) {
      const A = R[i], B = R[(i + 1) % 4], d = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const nrm = [B[1] - A[1], -(B[0] - A[0])], sv = G.a + Math.atan2(nrm[1], nrm[0]);
      if (Math.cos(sv) < -0.7) {                                            // západní okapová strana k bráně (podle fotek)
        K.okna(G, A, B, { pozice: [2.2, 4.4, 5.1, d - 2.6], pocet: 4, sirka: 0.8, rady: [[3.6, 5.2]], sklo: SKLO, ram: HNEDA, ramS: 0.12, parapet: true, sviti: 0.3, od: 0.04 });
        K.okna(G, A, B, { pozice: [d - 2.6], pocet: 1, sirka: 1.5, rady: [[1.0, 2.0]], sklo: SKLO, ram: HNEDA, ramS: 0.1, parapet: true, sviti: 0.3, od: 0.04 });
        K.okna(G, A, B, { pozice: [3.3], pocet: 1, sirka: 2.7, rady: [[0, 2.3]], sklo: HNEDA, ram: null, parapet: false, sviti: 0, od: 0.04 });
      } else { okno(A, B, Math.max(1, Math.round(d / 3.6)), 1.1, [[1.0, 2.3], [3.6, 5.0]]); }
    }
    if (osaS) K.sedlo(G, -L, L, -W, W, E, 2.6, STR, { presah: 0.6, stit: BILA });
    else K.sedlo(G, -L, L, -W, W, E, 2.6, STR, { osa: 't', presah: 0.6, stit: BILA }); }

  // stavby mimo data (ortofoto 12,2 px/m, bod Wikidat na pixelu 640, 848; posun −1,5 / +1,5 m jako obrysy z dat)
  const px = (x, y) => [M.bod[0] + (x - 640) / 12.2 - 1.5, M.bod[1] + (848 - y) / 12.2 + 1.5];
  const uhel = 25.8 * Math.PI / 180;
  // stodola / stáj na JV: severní polovina střechy tmavá, jižní světlá
  { const [x, y] = px(1022, 1067), G = K.ramec(x, y, K.vyska(x, y), uhel), L = 6.6, W = 3.95, E = 3.0;
    dum(G, L, W, E);
    K.okna(G, [-L, -W], [L, -W], { pocet: 4, okraj: 1.4, sirka: 0.9, rady: [[1.4, 2.2]], sklo: SKLO, ram: null, parapet: false, sviti: 0, od: 0.04 });
    K.dvere(G, [L, -W], [L, W], 3.95, 2.6, 2.6, { barva: DREVO, ram: null });
    K.sedlo(G, -L, L, -W, 0, E, 0, STR, { presah: 0, stit: false });                     // jen hmota pod střechou
    K.sedlo(G, -L, L, -W, W, E, 2.3, STR, { presah: 0.4, stit: ZED });
    // světlá jižní plocha střechy (plech) jako tenká vrstva nad tmavou
    { const p = 0.4, hE = E - p * 2.3 / W + 0.05, top = E + 2.3 + 0.05;
      K.quad('R', G, [L + p, -W - p, hE], [-L - p, -W - p, hE], [-L, 0, top], [L, 0, top], STR2); } }
  // zahradní domek na východě
  { const [x, y] = px(1056, 881), G = K.ramec(x, y, K.vyska(x, y), uhel - Math.PI / 2), L = 3.0, W = 2.25, E = 2.4;
    K.hranol(G, [[-L, -W], [L, -W], [L, W], [-L, W]], D, E, '#8a6440', { vicko: false });
    K.dvere(G, [-L, -W], [L, -W], 3.0, 0.9, 2.0, { barva: DREVO, ram: null });
    K.sedlo(G, -L, L, -W, W, E, 1.6, STR, { presah: 0.35, stit: DREVO }); }
}
