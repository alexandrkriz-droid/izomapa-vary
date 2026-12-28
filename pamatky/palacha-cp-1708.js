// Nábřeží Jana Palacha 1708: šedobéžový funkcionalistický nárožní činžák v ohybu nábřeží (přízemí + 5 pater, okap 19,8 m).
// V nároží sloupec 5 lodžií s vysunutými balkony, na pravém průčelí balkony nad vchodem, vlevo průjezd s modrošedými vraty a patry
// nad ním: ten vyplňuje ~3,7m mezeru v datech až k domu 1079. Střecha: šedé terasové pásy, uprostřed oranžové sedlo, béžová nástavba
// a široký komín (do 23 m). Podle fotky 060 (2026), ortofota a laseru.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ZU = -17.3;                                                // úroveň chodníku na nábřeží (společná pro celou severní řadu)
  const G = K.ramec(-OX, -OY, ZU, 0);                              // s, t = světové souřadnice z dat, h nad chodníkem
  const DNO = Math.min(K.dno + M.g - ZU, -0.8), RING = M.data.budovy[0].ring;
  const N0 = [611.96, 2244.71], C = [608.04, 2233.08], S0 = [614.99, 2220.65];   // roh u 1079, nároží, roh u 1101
  const ZED = '#c4b99f', PRIZEMI = '#8f7066', DVUR = '#cfc4a8', TERASA = '#8b867c', TASKY = '#c0623a', SKLO = '#46525f', BILA = '#f0ede5', ZAB = '#5d4a42';
  const E0 = 19.6, EP = 4.2;
  // ----- pomocné funkce společné severní řadě (průčelí A -> B, vnějšek vpravo; u podél, t dovnitř domu)
  const stena = (A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const mezi = (A, B, f) => [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
  const okna3 = (A, B, pozice, sirka, rady, o = {}) => {           // bílá trojdílná okna
    K.okna(G, A, B, { pozice, pocet: pozice.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, ...o });
    const E = stena(A, B);
    for (const u of pozice) for (const [h0, h1] of rady) for (const k of [-1, 1]) {
      const x = u + k * sirka / 6; K.quad('X', E, [x - 0.05, -0.08, h0], [x + 0.05, -0.08, h0], [x + 0.05, -0.08, h1], [x - 0.05, -0.08, h1], BILA);
    }
  };
  const balkon = (E, u, w, hl, h, barva, o = {}) => {              // deska a tyčové zábradlí (o.plne = plná výplň)
    K.box(E, u - w / 2, u + w / 2, -hl, 0, h - 0.16, h, '#a39a8a', { dno: true });
    const zab = (a, b, c, d) => K.box(E, a, b, c, d, h + (o.plne ? 0.05 : 0.9), h + 1.0, barva);
    zab(u - w / 2, u + w / 2, -hl, -hl + 0.06); zab(u - w / 2, u - w / 2 + 0.06, -hl, 0); zab(u + w / 2 - 0.06, u + w / 2, -hl, 0);
    if (!o.plne) for (let x = u - w / 2 + 0.03; x <= u + w / 2; x += 0.27) K.box(E, x - 0.03, x + 0.03, -hl, -hl + 0.05, h, h + 0.92, barva);
  };
  // střecha mezi bočními zdmi A–D a B–C: profil [[podíl hloubky, výška], ...] odpředu dozadu, barvy polí, barva štítů
  const strecha = (A, B, C, D, prof, barvy, stit) => {
    const L = prof.map(([f, h]) => [...mezi(A, D, f), h]), R = prof.map(([f, h]) => [...mezi(B, C, f), h]), aw = [1, G.P(0, 0, 23)[1], G.P(0, 0, 19)[1], 0];
    for (let i = 0; i + 1 < prof.length; i++) K.quad('R', G, L[i], R[i], R[i + 1], L[i + 1], barvy[i] || barvy[0], aw);
    for (const Q of [L, R]) for (let i = 1; i + 1 < Q.length; i++) K.tri('X', G, Q[0], Q[i], Q[i + 1], stit);
  };
  const okap = (A, B, h, barva = '#8f8b84') => K.box(stena(A, B), 0, delka(A, B), -0.3, 0.05, h - 0.22, h, barva);
  const zadni = (A, B, n, rady) => K.okna(G, A, B, { pocet: n, sirka: 1.2, okraj: 1.4, rady, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });

  const LZ = delka(N0, C), LJ = delka(C, S0), a1 = mezi(N0, C, (LZ - 2.8) / LZ), b1 = mezi(C, S0, 2.3 / LJ), Q = stena(a1, b1), LQ = delka(a1, b1);
  const a2 = Q.xy(0.15, 1.2).map((v, i) => v + [OX, OY][i]), b2 = Q.xy(LQ - 0.15, 1.2).map((v, i) => v + [OX, OY][i]);
  const NW = mezi(N0, C, 3.75 / LZ), ZADNI = [[625.63, 2226.74], [624.73, 2228.29], [623.88, 2227.8], [619.5, 2235.34], [620.68, 2235.61], [621.56, 2238.16]];
  K.hranol(G, [NW, a1, b1, S0, ...ZADNI], DNO, EP, PRIZEMI, { vicko: false });
  K.hranol(G, [N0, a1, a2, b2, b1, S0, ...ZADNI, [622.82, 2241.57]], EP, E0, ZED, { vicko: false });
  K.deska(G, [N0, C, S0, ...ZADNI, [622.82, 2241.57]], E0 + 0.2, TERASA, { buf: 'R' });
  K.deska(G, [a1, C, b1, b2, a2], E0 - 0.05, ZED);                 // podhled nad nejvyšší lodžií
  okap(N0, C, E0 + 0.22); okap(C, S0, E0 + 0.22);
  // průjezd: zapuštěná modrošedá vrata a překlad
  const Z = stena(N0, C), J = stena(C, S0);
  K.box(Z, 0, 3.75, 0.5, 0.7, DNO, EP, '#6a5a54');
  K.box(Z, 0.4, 3.4, 0.4, 0.5, 0, 3.5, '#8c9bb0'); K.box(Z, 1.87, 1.93, 0.37, 0.41, 0, 3.5, '#66738a');
  K.box(stena([622.82, 2241.57], [621.56, 2238.16]), 0, 3.6, -0.2, 0, DNO, EP, '#5a4d48');
  // západní průčelí (k 1079) a jižní průčelí (k 1101)
  const RADY = [[5.2, 6.85], [8.25, 9.9], [11.3, 12.95], [14.35, 16.0], [17.4, 19.0]];
  okna3(N0, C, [2.5, 7.4], 1.75, RADY); okna3(N0, C, [7.4], 1.75, [[2.05, 3.7]]);
  okna3(C, S0, [3.75, 9.6, 12.4], 1.75, RADY); okna3(C, S0, [3.75, 9.6, 12.4], 1.75, [[2.05, 3.7]]);
  for (const [P, R, us] of [[N0, C, [7.4]], [C, S0, [3.75, 9.6, 12.4]]]) {
    K.box(stena(P, R), us[0] > 7 ? 3.75 : 2.3, us[0] > 7 ? LZ - 2.8 : LJ, -0.06, 0.02, DNO, 1.1, K.sv(PRIZEMI, 0.84));
    K.okna(G, P, R, { pozice: us, pocet: us.length, sirka: 1.2, rady: [[0.25, 0.85]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, od: 0.08 });
  }
  const PODLAHY = [4.35, 7.4, 10.45, 13.5, 16.55];
  for (const p of PODLAHY) {
    okna3(C, S0, [6.75], 1.9, [[p + 0.1, p + 2.5]]);
    balkon(J, 6.75, 2.5, 0.9, p, ZAB);
  }
  K.dvere(G, C, S0, 6.75, 1.7, 3.2, { h0: 0.2, barva: '#2f2722', ram: '#6d564e', ramS: 0.2, od: 0.08 });
  // nárožní lodžie
  okna3(a1, b1, [LQ / 2], 1.7, [[2.05, 3.7]]);
  const VYPLN = ['#4d433d', '#cfcabd', '#8d8272', '#9a4d38', '#5d4a42'];
  PODLAHY.forEach((p, i) => {
    okna3(a2, b2, [LQ / 2 - 0.15], 2.3, [[p + 0.1, p + 2.4]]);
    K.box(Q, 0, LQ, -1.0, 1.2, p - 0.18, p, '#a39a8a', { dno: true });
    for (const [x0, x1, t0, t1] of [[0, LQ, -1.0, -0.93], [0, 0.07, -1.0, 0], [LQ - 0.07, LQ, -1.0, 0]]) {
      K.box(Q, x0, x1, t0, t1, p + 0.12, p + 0.92, VYPLN[i]); K.box(Q, x0 - 0.02, x1 + 0.02, t0 - 0.02, t1 + 0.02, p + 0.94, p + 1.02, ZAB);
    }
  });
  K.box(Q, 0.05, LQ - 0.05, -0.1, -0.02, 5.4, 7.22, '#39363a');    // zasklená spodní lodžie
  for (let i = 0; i <= 4; i++) { const x = 0.08 + (LQ - 0.16) * i / 4; K.box(Q, x - 0.05, x + 0.05, -0.16, -0.08, 4.35, 7.22, '#7a4a42'); }
  // střecha: oranžové sedlo nad oběma křídly, nástavba, komín
  const bod = (F, u, t) => F.xy(u, t).map((v, i) => v + [OX, OY][i]);
  strecha(bod(Z, 0.05, 2.9), bod(Z, 10.2, 2.9), bod(Z, 10.2, 8.3), bod(Z, 0.05, 8.3), [[0, 19.85], [0.72, 22.4], [1, 19.85]], [TASKY, TASKY], ZED);
  strecha(bod(J, 5.5, 2.9), bod(J, LJ - 0.05, 2.9), bod(J, LJ - 0.05, 7.8), bod(J, 5.5, 7.8), [[0, 19.85], [0.72, 22.4], [1, 19.85]], [TASKY, TASKY], ZED);
  K.box(J, 3.6, 7.7, 2.7, 7.9, 19.8, 22.9, '#cdc2a8', { top: '#b9bcbd' });
  K.okna(G, bod(J, 3.6, 2.7), bod(J, 7.7, 2.7), { pozice: [2.0], pocet: 1, sirka: 0.9, rady: [[21.4, 22.1]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.box(J, 8.5, 10.4, 2.7, 3.7, 19.8, 23.1, '#a89378', { top: '#4f4a45' });
  zadni([623.88, 2227.8], [619.5, 2235.34], 3, [[2.05, 3.7], ...RADY]);
}
