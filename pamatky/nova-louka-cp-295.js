// Nová louka 295, dům Rich II: úzký řadový dům mezi Embassy (296, JZ, výrazně nižší) a blokem 2053 (SV).
// Holý světle krémový JZ štít nad střechou Embassy, vpředu krátká červená plechová střecha s hranatým vikýřem, za ní dlouhá světlá
// plochá střecha až do dvora, strojovna výtahu, cihlový komín u štítu. Průčelí: travertinový parter s vínovou výlohou a mezipatrem,
// 3 patra s dvojicemi oken v hnědém keramickém rámu, 4. patro s vodorovnými pásy, hlavní římsa.
// Podle fotek z Commons (178 = 04 čelně, 01, 02 šikmo, 079 z výšky od JZ), ortofota a laseru DMP 1G (střecha 404,4–405,1 m, ulice 380,5).
// Rámec G: s podél průčelí od SV rohu (u 2053) k JZ (0..6,8), t dovnitř bloku, h nad chodníkem (stejná úroveň jako model 2053).
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const O = [1293.19 - OX, 698.77 - OY], ANG = Math.atan2(698.77 - 726.98, 1293.19 - 1330.12), S0 = K.svet.sub(O[0], O[1], ANG);
  const ul = (s) => { const [x, y] = S0.xy(s, -1.5); return K.vyska(x, y); };
  const Z = Math.min(ul(-44.47), ul(-22.47), ul(-2.47), ul(3.53)), G = K.svet.sub(O[0], O[1], ANG, Z - M.g), DNO = Math.min(M.b - Z, -0.5);
  const box = (s0, s1, t0, t1, h0, h1, c, o) => K.box(G, s0, s1, t0, t1, h0, h1, c, o);
  const W = 6.82, A = [0, 0], B = [W, 0], E = 21.6, HR = 24.1, TS = 3.3;   // šířka, římsa, plochá střecha, hloubka červené střechy
  const ZED = '#f3eee3', STIT = '#f3eee3', KAM = '#c2b19f', HNED = '#7d5a45', VIN = '#6e2a22', CERV = '#a04a3c', STR = '#cfcdc6';
  const SKLO = '#46525e', SKLO2 = '#2d3338', BILA = '#f0ece2', PLECH = '#7b8084';

  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.25);
  const orez = (Q, t0) => {                                          // část půdorysu za t0
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[(i + Q.length - 1) % Q.length], b = Q[i], ia = a[1] >= t0, ib = b[1] >= t0;
      if (ia !== ib) out.push([a[0] + (b[0] - a[0]) * (t0 - a[1]) / (b[1] - a[1]), t0]);
      if (ib) out.push(b);
    }
    return out;
  };
  K.hranol(G, P, DNO, E, ZED, { vicko: false });
  const PZ = orez(P, TS);
  K.hranol(G, PZ, E, HR, ZED, { vicko: STR, vickoBuf: 'R' });
  // JZ štítová zeď s nízkou atikou, vpředu zkosená podle střechy; dole ustupuje za Embassy
  const J0 = [W, 0], J1 = P.reduce((a, q) => (q[0] + q[1] > a[0] + a[1] ? q : a)), JL = Math.hypot(J1[0] - J0[0], J1[1] - J0[1]);
  K.profil(G, J0, J1, [[0, E], [0.2, E + 0.25], [TS, 24.95], [13.0, 24.85], [13.0, 24.5], [JL, 24.4], [JL, E]], 0.3, STIT, { od: -0.28 });
  K.lem(G, J0, J1, [[0.2, E + 0.25], [TS, 24.95], [13.0, 24.85]], '#8d4a40', 0.08, 0.4, -0.34);
  K.lem(G, J0, J1, [[13.0, 24.5], [JL, 24.4]], '#b9b5ab', 0.08, 0.4, -0.34);
  K.profil(G, [0, TS], [0, 0], [[0, E], [0, 24.7], [TS, E]], 0.25, ZED, { od: -0.25 });
  // zadní atika
  const J2 = P.reduce((a, q) => (q[1] - q[0] > a[1] - a[0] ? q : a));
  K.profil(G, J1, J2, [[0, HR - 0.3], [Math.hypot(J2[0] - J1[0], J2[1] - J1[1]), HR - 0.3], [Math.hypot(J2[0] - J1[0], J2[1] - J1[1]), HR + 0.3], [0, HR + 0.3]], 0.25, STIT, { od: -0.25 });

  // červená plechová střecha s hranatým vikýřem
  K.quad('R', G, [0.05, -0.3, E - 0.05], [W - 0.2, -0.3, E - 0.05], [W - 0.2, TS, 24.7], [0.05, TS, 24.7], CERV);
  K.quad('X', G, [W - 0.2, TS, HR], [0.05, TS, HR], [0.05, TS, 24.7], [W - 0.2, TS, 24.7], K.sv(CERV, 0.8));
  box(0.05, W - 0.2, TS - 0.15, TS + 0.15, 24.6, 24.78, CERV);
  for (let s = 0.7; s < W - 0.4; s += 0.65) K.quad('R', G, [s - 0.05, -0.3, E], [s + 0.05, -0.3, E], [s + 0.05, TS, 24.75], [s - 0.05, TS, 24.75], '#7f3a30');
  box(1.2, 5.6, 0.35, 3.0, E, 24.3, ZED);
  box(0.95, 5.85, 0.0, 3.4, 24.3, 24.5, CERV);
  K.okna(G, [1.2, 0.35], [5.6, 0.35], { pozice: [1.35, 3.05], pocet: 2, sirka: 1.1, rady: [[22.1, 23.6]], sklo: SKLO2, ram: '#cdc6b8', ramS: 0.08, parapet: false });

  // ===== průčelí
  box(0, W, -0.1, 0, DNO, 7.6, KAM); box(0, W, -0.2, 0, 7.6, 7.8, K.sv(KAM, 0.92));
  box(0.7, 4.7, -0.16, -0.08, 0.1, 3.0, VIN);
  K.okna(G, A, B, { pozice: [1.85, 3.5], pocet: 2, sirka: 1.0, rady: [[0.8, 2.7]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.2 });
  K.okna(G, A, B, { pozice: [1.3], pocet: 1, sirka: 0.9, rady: [[0.8, 2.7]], sklo: SKLO2, ram: null, parapet: false, sviti: 0.8, od: 0.2 });
  K.dvere(G, A, B, 5.45, 1.0, 2.6, { h0: 0.1, barva: '#2a2624', ram: '#a89a89', ramS: 0.12, od: 0.12 });
  K.okna(G, A, B, { pozice: [1.4, 3.42, 5.45], pocet: 3, sirka: 1.45, rady: [[4.6, 6.2]], sklo: SKLO2, ram: VIN, ramS: 0.09, parapet: false, pricle: VIN, od: 0.13 });
  for (const h of [8.1, 11.6, 15.1]) {
    box(0.7, 6.2, -0.09, 0, h - 0.25, h + 1.85, HNED);
    K.okna(G, A, B, { pozice: [2.25, 4.65], pocet: 2, sirka: 1.8, rady: [[h, h + 1.6]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, pricle: BILA, od: 0.12 });
  }
  K.okna(G, A, B, { pozice: [2.25, 4.65], pocet: 2, sirka: 1.8, rady: [[18.7, 20.1]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false, pricle: BILA });
  for (const h of [18.45, 18.95, 19.45, 19.95, 20.4]) for (const [s0, s1] of [[0, 1.2], [5.7, W]]) box(s0, s1, -0.08, 0, h, h + 0.12, '#cfc7b8');
  box(0, W, -0.14, 0, 18.25, 18.45, '#d3cbbb'); box(0, W, -0.35, 0, 20.8, 21.15, ZED); box(-0.02, W + 0.02, -0.6, 0, 21.15, E, ZED, { top: '#5b4a44' });

  // ===== dvůr a střecha: strojovna výtahu, komín, vzduchotechnika, okna do dvora (odhad)
  box(2.2, 7.3, 13.4, 16.3, HR, 26.7, '#d5d2c9', { top: PLECH });
  K.okna(G, [7.3, 13.4], [7.3, 16.3], { pocet: 1, sirka: 1.6, rady: [[24.9, 26.2]], sklo: '#6b747a', ram: PLECH, ramS: 0.08, parapet: false });
  box(4.6, 5.8, 10.6, 11.8, HR, HR + 0.9, '#a9aba8'); box(3.0, 4.2, 26.0, 27.4, HR, HR + 0.7, '#b4b4ae');
  { const k = 12.2 / JL, s = J0[0] + (J1[0] - J0[0]) * k; box(s - 0.35, s + 0.45, 11.7, 12.7, 17.0, 26.6, '#94503f'); box(s - 0.45, s + 0.55, 11.6, 12.8, 26.6, 26.85, '#6d4238'); }
  const ROK = [[8.4, 10.1], [11.9, 13.6], [15.4, 17.1], [18.9, 20.6], [21.9, 23.3]];
  for (const e of K.hrany(G, P)) {
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    if (e.L < 3 || m[1] < 1 || e.n[0] > 0.7) continue;                // průčelí a JZ štít bez oken
    if (e.n[1] > 0.7 && m[1] > 28) K.okna(G, e.A, e.B, { pocet: 3, okraj: 1.4, sirka: 1.2, rady: [[4.9, 6.6], ...ROK], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    else if (m[0] > 1.5) K.okna(G, e.A, e.B, { pocet: 1, sirka: 1.0, rady: ROK, sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  }
}
