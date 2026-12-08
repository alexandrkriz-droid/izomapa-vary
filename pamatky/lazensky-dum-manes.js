// Lázeňský dům Mánes (Mánes I, Křižíkova 1352): pozdně secesní lázeňský dům, bílá omítka s tmavě červenými linkami,
// čtyři patra, stříbřitá plechová (zinková) mansardová střecha se čtyřmi nárožními pavilony a vikýři s červenými boky,
// na severním průčelí k ulici střední rizalit s trojdílnými okny a štítem s obloukovým vrcholem, na bočních fasádách
// balkony. Modelář: modelar-j. Podle fotek z Commons (01 a 07 od SV z ulice, 05 a 06 severní průčelí čelně, 02/04 ze
// silnice, 08 s restaurací), ortofota (světlá střecha, červené štíty vikýřů i na jižní straně) a laseru (medián 17,6 m,
// p90 19,7 m, max 20,6 m). Jižní (k divákovi) a západní fasáda nejsou na fotkách: převzato členění severní a východní.
// Rámec K.F: +s = Z, −s = V, +t = J (svah k lesu), −t = S (ulice Křižíkova).
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9e5dc', DEK = '#f4f1ea', LINKA = '#8b3c33', CERV = '#8a3a31', SOKL = '#a8a296', PLECH = '#b4babd', PLECH2 = '#a3aaae';
  const SKLO = '#465059', RAM = '#f7f6f2';
  const E = 14.0, VM = 4.0;
  const R = [[1.3, 3.1], [4.6, 6.4], [7.9, 9.7], [11.2, 13.0]];
  const P = K.pudorys(0, F, 0.3);
  const usek = (A, B, u) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]); return [A[0] + (B[0] - A[0]) * u / L, A[1] + (B[1] - A[1]) * u / L]; };
  const okno = (A, B, poz, rady, o = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: o.w ?? 1.15, rady, sklo: SKLO, ram: o.ram === undefined ? DEK : o.ram, ramS: 0.12, pricle: RAM, parapet: o.parapet ?? true, od: o.od ?? 0.05, sviti: 0.3 });
  const balkon = (A, B, u, w, h, hl) => {
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...usek(A, B, u), ang);
    K.box(G, -w / 2, w / 2, -hl, 0, h - 0.3, h, DEK);
    K.box(G, -w / 2, w / 2, -hl - 0.02, -hl + 0.1, h - 0.3, h - 0.18, LINKA);
    K.balustrada(G, [-w / 2, -hl + 0.1], [w / 2, -hl + 0.1], h, 0.95, DEK, { krok: 0.2 });
    K.balustrada(G, [-w / 2 + 0.1, 0], [-w / 2 + 0.1, -hl + 0.1], h, 0.95, DEK, { krok: 0.2 });
    K.balustrada(G, [w / 2 - 0.1, -hl + 0.1], [w / 2 - 0.1, 0], h, 0.95, DEK, { krok: 0.2 });
  };

  // ===== 1) hmota, linky, korunní římsa =====
  K.hranol(F, P, K.dno, 0.8, SOKL, { vicko: false });
  K.hranol(F, P, 0.8, E, ZED, { vicko: false });
  K.rimsa(F, P, 0.75, 0.15, 0.1, LINKA);
  for (const h of [4.0, 10.6]) K.rimsa(F, P, h, 0.12, 0.06, LINKA);
  K.rimsa(F, P, E - 0.45, 0.45, 0.55, DEK);
  K.deska(F, P, E - 0.05, PLECH2, { buf: 'R' });
  for (const e of K.hrany(F, P)) {
    if (e.L < 2.0 || e.soused > 0.5) continue;
    if (e.n[1] < -0.9 && e.L > 9) continue;                          // střední rizalit S průčelí zvlášť
    const n = Math.max(1, Math.round(e.L / 2.6)), poz = Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n);
    const vid = e.divak > -0.2, w = e.L < 3 ? Math.min(1.0, e.L * 0.45) : 1.15;
    okno(e.A, e.B, poz, R, { w, ram: vid ? DEK : null, parapet: vid });
  }

  // ===== 2) střední rizality: S (k ulici) s trojdílnými okny a štítem, J s balkonem =====
  const rizalit = (A, B, stit) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    for (const r of R.slice(1, 3)) K.okna(F, A, B, { pozice: [L * 0.2, L * 0.5, L * 0.8], pocet: 3, sirka: L * 0.27, rady: [r], sklo: SKLO, ram: DEK, ramS: 0.18, pricle: RAM, parapet: false, od: 0.05, sviti: 0.3 });
    okno(A, B, [L * 0.2, L * 0.5, L * 0.8], [R[0], R[3]], { w: 1.5 });
    K.okna(F, A, B, { pozice: [L * 0.5], pocet: 1, sirka: L - 0.4, rady: [[R[0][1] + 0.35, R[0][1] + 0.6]], sklo: LINKA, ram: null, parapet: false, sviti: 0, od: 0.06 });
    balkon(A, B, L / 2, L - 0.3, R[3][0] - 0.15, 0.7);
    if (!stit) return;
    const ang = Math.atan2(B[1] - A[1], B[0] - A[0]), G = F.sub(...A, ang);
    K.box(G, 0.3, L - 0.3, 0, 2.6, E - 0.5, E + 3.0, ZED);              // nástavba nad okapem (vnitřek +t místního rámu)
    K.rimsa(G, [[0.3, 0], [L - 0.3, 0], [L - 0.3, 2.6], [0.3, 2.6]], E - 0.2, 0.2, 0.15, LINKA);
    okno(usek(A, B, 0.3), usek(A, B, L - 0.3), [1.6, (L - 0.6) / 2, L - 2.2], [[E + 0.6, E + 2.3]], { w: 1.2 });
    K.stit(F, usek(A, B, 0.3), usek(A, B, L - 0.3), E + 3.0, 2.2, ZED, 'pul', { tl: 2.6, od: -2.6, lem: DEK });
    okno(usek(A, B, 0.3), usek(A, B, L - 0.3), [(L - 0.6) / 2], [[E + 3.6, E + 4.5]], { w: 0.7, parapet: false });
    K.box(G, 0.3, L - 0.3, 2.6, 4.2, E + 3.0, E + 3.3, PLECH2);
  };
  rizalit([-4.95, -9.29], [4.71, -9.46], true);
  rizalit([5.0, 9.46], [-5.0, 9.46], false);

  // ===== 3) boční fasády (Z a V): balkony na vystupujících středních částech =====
  for (const [A, B] of [[[12.5, -4.14], [12.45, 4.02]], [[-12.47, 4.27], [-12.5, -3.81]]]) {
    for (const r of [R[2], R[3]]) { balkon(A, B, 2.0, 2.4, r[0] - 0.15, 0.9); balkon(A, B, 6.1, 2.4, r[0] - 0.15, 0.9); }
    balkon(A, B, 4.05, 7.8, R[1][0] - 0.15, 0.9);
  }

  // ===== 4) střecha: mansarda nad celkem, čtyři vyšší nárožní pavilony, vikýře s červenými boky =====
  K.mansarda(F, -11.42, 11.36, -8.4, 9.46, E, VM, 1.6, 1.0, PLECH, { horni: PLECH2, presah: 0.45, tasky: false });
  const pav = [[5.3, 11.4], [-11.42, -5.3]], pavT = [[-8.4, -2.0], [2.6, 9.46]];
  for (const [s0, s1] of pav) for (const [t0, t1] of pavT) K.mansarda(F, s0, s1, t0, t1, E, VM + 1.0, 1.2, 1.6, PLECH, { horni: PLECH2, presah: 0.5, tasky: false });
  // velké dvojité vikýře na pavilonech (S, J, Z, V strana)
  const vikyr = (s, t, a, w) => K.vikyr(F, s, t, a, w, 1.6, E + 0.4, 2.3, CERV, PLECH2, { ram: DEK });
  for (const s of [8.35, -8.36]) { vikyr(s, -8.75, Math.PI, 2.4); vikyr(s, 9.8, 0, 2.4); }
  for (const t of [-5.2, 6.0]) { vikyr(11.75, t, -Math.PI / 2, 2.0); vikyr(-11.8, t, Math.PI / 2, 2.0); }
  // menší vikýře s obloukovým čelem mezi pavilony a nad jižním rizalitem
  for (const s of [-3.3, 0, 3.3]) K.vikyr(F, s, 9.7, 0, 1.2, 1.4, E + 0.5, 1.6, CERV, PLECH2, { ram: DEK });
  for (const s of [-3.8, 3.8]) K.vikyr(F, s, -8.7, Math.PI, 1.3, 1.4, E + 0.6, 1.4, CERV, PLECH2, { ram: DEK });
  // komíny
  for (const [s, t] of [[-6.0, 0.3], [6.5, 0.3], [1.5, 3.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.5, 0.5, E + VM, E + VM + 1.8, ZED, { top: '#4a4644' });
}
