// Zámecký vrch 6/2062 (a 500): dvě části podle ortofota i fotek patří k sobě – vlevo bílý balkonový blok se šedou plechovou střechou
// a prosklenými vikýři, vpravo užší bílý dům se štítem do ulice a červenou taškovou střechou, u č. p. 429 oblouková branka.
// Podle 148, 159 (zadní strana), fotky/01–05, ortofota a laseru (blok: okap 17,0, hřeben 22,2). Štítová část je v laseru ještě nízká
// (hřeben 14,2), fotky ukazují dnešní vyšší stavbu: parter + 3 patra, vrchol nad mansardou č. p. 429 -> okap 17,0, hřeben 19,8 (odhad z fotek).
// Není to Ohmannův dům (jiná budova, oid 334b8547). Nápisy vynechány.
// Rámec G: s podél průčelí od SZ k JV, t od ulice ke svahu, h = výška v m n. m. − 392,6 (přímo laser DMP 1G); celý dům je posunutý
// o 1,6 m nahoru, protože vyhlazený terén mapy tu leží o tolik výš než skutečná ulice.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(1475.04, 1096.35), ANG = Math.atan2(1086.0 - 1096.35, 1486.19 - 1475.04), L = 15.21;
  const G = K.svet.sub(O[0], O[1], ANG, 1.6 - M.g), DNO = M.b - 1.6;
  const orez = (Q, f) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b); if (fa <= 0) o.push(a); if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } }); return o; };
  const zKN = (KN, t) => { let i = 0; while (i < KN.length - 2 && t > KN[i + 1][0]) i++; const [a, b] = [KN[i], KN[i + 1]]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); };
  // hmota: půdorys P, střecha po rovinách mezi body KN, stěny až po střechu; barvy: ulice, bok, zadní strana
  const hmota = (P, KN, STR, col) => {
    const S = { ...G, P: (s, t, h) => G.P(s, t, zKN(KN, t) + h) }, nk = KN.length;
    for (let i = 0; i < nk - 1; i++) {
      let Q = P; if (i > 0) Q = orez(Q, ([, t]) => KN[i][0] - t); if (i < nk - 2) Q = orez(Q, ([, t]) => t - KN[i + 1][0]);
      if (Q.length > 2) K.deska(S, Q, 0, STR[i], { buf: 'R' });
    }
    for (const e of K.hrany(G, P)) {
      const us = [0, 1], dt = e.B[1] - e.A[1]; if (Math.abs(dt) > 0.1) for (const [t] of KN) { const u = (t - e.A[1]) / dt; if (u > 0.01 && u < 0.99) us.push(u); }
      us.sort((a, b) => a - b);
      const p = (u) => [e.A[0] + (e.B[0] - e.A[0]) * u, e.A[1] + dt * u], c = e.n[1] < -0.8 ? col[0] : e.n[1] > 0.45 ? col[2] : col[1];
      for (let i = 0; i + 1 < us.length; i++) { const a = p(us[i]), b = p(us[i + 1]); K.quad('X', G, [...a, DNO], [...b, DNO], [...b, zKN(KN, b[1])], [...a, zKN(KN, a[1])], c); }
    }
  };
  const pas = (h, v, k, col, a = 0, b = L) => K.box(G, a, b, -k, 0.02, h, h + v, col);            // římsa / kordon na průčelí
  const okna = (A, B, poz, rady, sirka, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka, rady, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, pricle: BILA, ...o });
  // vikýř na uliční střeše: líc v t, spodek h0, zeď do h1, sedlová stříška v
  const vikyr = (KN, s, t, sir, h0, h1, v, zed, str, o = {}) => {
    let td = t; while (td < t + 5 && zKN(KN, td) < h1 + v * 0.6) td += 0.2;
    K.box(G, s - sir / 2, s + sir / 2, t, td, h0, h1, zed);
    K.sedlo(G, s - sir / 2, s + sir / 2, t, td, h1, v, str, { osa: 't', presah: 0.18, stit: zed });
    K.okna(G, [s - sir / 2, t], [s + sir / 2, t], { pocet: 1, sirka: sir * 0.55, rady: [[h0 + 0.35, h1 - 0.15]], sklo: SKLO, ram: o.ram || BILA, ramS: 0.1, parapet: false, pricle: BILA });
  };
  const komin = (KN, s, t, b, d, v, col) => { const h = zKN(KN, t); K.box(G, s - b / 2, s + b / 2, t - d / 2, t + d / 2, h - 0.8, h + v, col, { top: '#4b4844' }); K.box(G, s - b / 2 - 0.08, s + b / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h + v - 0.3, h + v - 0.12, K.sv(col, 0.85)); };
  const svetlik = (KN, s, t) => { const S = { ...G, P: (a, b, h) => G.P(a, b, zKN(KN, b) + h) }; K.box(S, s - 0.4, s + 0.4, t - 0.55, t + 0.55, 0, 0.1, '#6b7076', { top: SKLO }); };
  // okna na zadní straně ke svahu (odhad)
  const zadni = (P, rady, o = {}) => { for (const e of K.hrany(G, P)) if (e.n[1] > 0.45 && e.L > 2) { const n = Math.max(1, Math.round(e.L / 2.7)); okna(e.A, e.B, Array.from({ length: n }, (_, i) => e.L * (i + 0.5) / n), rady, 1.0, o); } };
  const balkon = (u0, u1, h, hl, zab, col) => {                                                  // deska a tyčové zábradlí na průčelí
    K.box(G, u0, u1, -hl, 0, h - 0.18, h, col, { dno: true });
    K.box(G, u0, u1, -hl, -hl + 0.06, h + 0.92, h + 1.0, zab); K.box(G, u0, u0 + 0.05, -hl, 0, h + 0.92, h + 1.0, zab); K.box(G, u1 - 0.05, u1, -hl, 0, h + 0.92, h + 1.0, zab);
    for (let u = u0 + 0.02; u < u1; u += 0.32) K.box(G, u, u + 0.06, -hl, -hl + 0.05, h, h + 0.95, zab);
  };
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.2), A = [0, 0], B = [L, 0];
  const ZED = '#ecebe6', BILA = '#f4f3ee', SEDA = '#8b9399', STR = '#959da3', TASKY = '#b5573a', SKLO = '#445262', KAMEN = '#8f7f6c', RAMO = '#b9c4c4';
  const KN = [[0, 17.3], [5.2, 22.2], [11.8, 17.2]], SG = 8.4, SB = 13.6, ZG = 13.1, FG = 0.3;
  const PB = orez(P, ([s]) => s - SG);
  hmota(PB, KN, [STR, '#4f565d'], [ZED, ZED, ZED]);
  // ===== balkonový blok: parter + 4 řady balkonů, nahoře prosklené vikýře v šikmině
  pas(DNO, 5.9 - DNO, 0.05, '#a7a49c', 0, SG); pas(17.05, 0.25, 0.25, SEDA, 0, SG);
  const OB = [1.2, 3.2, 5.2, 7.2];
  okna(A, B, OB, [[6.3, 8.3]], 1.1, { oblouk: 'seg', ram: RAMO, pricle: RAMO, parapet: false });
  okna(A, B, OB, [[9.0, 11.1], [11.9, 14.0], [14.8, 16.8]], 1.15, { ram: RAMO, pricle: RAMO, parapet: false });
  for (const h of [8.9, 11.8, 14.7]) balkon(0.5, 7.9, h, 1.1, BILA, '#d9d9d4');
  balkon(0.5, 7.9, 17.4, 1.0, BILA, '#d9d9d4');
  for (const s of OB) { K.box(G, s - 0.75, s + 0.75, 0.5, 3.6, 17.3, 19.7, SEDA, { top: STR }); K.okna(G, [s - 0.75, 0.5], [s + 0.75, 0.5], { pocet: 1, sirka: 1.15, rady: [[17.6, 19.4]], sklo: SKLO, ram: RAMO, ramS: 0.1, parapet: false }); }
  for (const s of [1.4, 3.3, 5.2, 7.1]) { svetlik(KN, s, 7.4); svetlik(KN, s, 9.6); }
  komin(KN, 7.6, 5.4, 0.8, 0.9, 1.4, '#d8d7d2'); for (const s of [6.6, 6.9]) K.valec(G, s, 5.8, 0.1, 21.4, 23.6, 6, '#b9bec1');
  // ===== štítová část s hřebenem kolmo k ulici
  K.box(G, SG, SB, FG, ZG, DNO, 17.0, ZED);
  K.sedlo(G, SG, SB, FG, ZG, 17.0, 2.8, TASKY, { osa: 't', presah: 0.25, stit: ZED });
  const GA = [SG, FG], GB = [SB, FG], GL = SB - SG;
  K.lem(G, GA, GB, [[-0.2, 16.8], [GL / 2, 19.75], [GL + 0.2, 16.8]], SEDA, 0.2, 0.45, -0.1);
  okna(GA, GB, [1.0, 2.6, 4.2], [[5.9, 8.7]], 0.8, { ram: RAMO, pricle: RAMO, parapet: false, sviti: 0.7 });
  okna(GA, GB, [1.0, 2.6, 4.2], [[9.2, 11.2], [12.0, 14.0], [14.8, 16.6]], 0.85, { ram: RAMO, pricle: RAMO, parapet: false });
  const GF = G.sub(0, FG);
  for (const h of [9.05, 11.85, 14.65]) { K.box(GF, SG + 1.7, SG + 3.5, -0.95, 0, h - 0.18, h, '#d9d9d4', { dno: true }); K.box(GF, SG + 1.7, SG + 3.5, -0.95, -0.89, h + 0.92, h + 1.0, BILA); for (let u = 1.72; u < 3.5; u += 0.3) K.box(GF, SG + u, SG + u + 0.06, -0.95, -0.9, h, h + 0.95, BILA); }
  // oblouková branka k č. p. 429
  K.box(G, SB, 15.05, 0.7, 5.4, DNO, 9.3, ZED); K.quad('R', G, [SB, 0.4, 9.3], [15.05, 0.4, 9.3], [15.05, 2.8, 10.3], [SB, 2.8, 10.3], SEDA); K.box(G, SB, 15.05, 2.8, 5.4, 9.3, 10.3, ZED, { top: SEDA });
  K.okna(G, [SB, 0.7], [15.05, 0.7], { pozice: [0.72], pocet: 1, sirka: 0.95, rady: [[5.7, 8.0]], oblouk: 'pul', sklo: '#4a4c4e', ram: BILA, ramS: 0.12, parapet: false, sviti: 0 });
  // ===== zadní strana (159): kamenný sokl, balkony, zadní část branky
  K.box(G, SB, 15.1, 5.4, ZG, DNO, 9.0, ZED, { top: SEDA });
  K.box(G, SG, SB, ZG, ZG + 0.08, DNO, 5.6, KAMEN);
  const ZA = [SB, ZG], ZB = [SG, ZG];
  okna(ZA, ZB, [1.0, 2.6, 4.2], [[6.2, 8.4]], 0.95, { ram: RAMO, pricle: RAMO, parapet: false });
  okna(ZA, ZB, [0.95, 4.25], [[9.4, 11.0], [12.2, 13.8], [15.0, 16.5]], 0.8, { ram: RAMO, pricle: RAMO, parapet: false });
  for (const h of [9.2, 12.0, 14.8, 17.2]) { K.box(G, SG + 1.7, SG + 3.5, ZG, ZG + 0.95, h - 0.18, h, '#d9d9d4', { dno: true }); K.box(G, SG + 1.7, SG + 3.5, ZG + 0.89, ZG + 0.95, h, h + 1.0, '#dcdcd8'); }
  okna([SG, 11.8], [0.1, 11.8], OB, [[6.3, 8.2], [9.1, 11.0], [12.0, 13.9], [14.9, 16.6]], 1.0, { ram: RAMO, pricle: RAMO, parapet: false });
  for (const h of [8.9, 11.8, 14.7]) K.box(G, 0.6, 7.8, 11.8, 12.7, h - 0.18, h, '#d9d9d4', { dno: true });
}
