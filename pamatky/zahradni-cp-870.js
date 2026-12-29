// Zahradní 870: teplý okrový řadový dům s krémovými články, 6 os (2+2+2), bosované přízemí s půlkruhovými okny a portálem, dva balkony
// nad sebou, štítky nad okny 2. patra, konzolová římsa. Tmavá sedlová střecha se 3 bílými vikýři k ulici a komíny na hřebeni; zadní
// polovina šedomodrý plech mírného sklonu se třemi širokými nízkými pultovými vikýři (hlavní pohled mapy) a světlá zadní stěna (okna
// odhad). Podle fotek 105, 107, 114, ortofota a laseru (hřeben ~404 m n. m. = 22 m nad ulicí, jen 28 bodů).
// Rámec G: s podél ulice od JV rohu (Rudolf II.) k SZ (č. p. 898), t dovnitř bloku, h nad chodníkem před průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(974.51, 1518.8), Q = w(963.91, 1526.76), ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(ul(1), ul(12.3)) - M.g, G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.8);
  const L = 13.26, D = 13.25, A = [0, 0], B = [L, 0], ZA = [L, D], ZB = [0, D];
  // střecha z příčného řezu [[t, h], …] protažená podél s0..s1, boky (štítové zdi) od výšky e
  const rez = (s0, s1, prof, barvy, e, zed) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [t0, h0] = prof[i], [t1, h1] = prof[i + 1];
      K.quad('R', G, [s0, t0, h0], [s1, t0, h0], [s1, t1, h1], [s0, t1, h1], barvy[i]);
      for (const s of [s0, s1]) K.quad('X', G, [s, t0, e], [s, t1, e], [s, t1, h1], [s, t0, h0], zed);
    }
  };
  const komin = (s, t, a, b, h0, h1, col) => { K.box(G, s - a / 2, s + a / 2, t - b / 2, t + b / 2, h0, h1, col); K.box(G, s - a / 2 - 0.08, s + a / 2 + 0.08, t - b / 2 - 0.08, t + b / 2 + 0.08, h1 - 0.25, h1, K.sv(col, 0.85), { top: '#4a4744' }); };
  const balkon = (u0, u1, h, k, deska, zab) => { K.box(G, u0, u1, -k, 0, h - 0.25, h, deska); for (const u of [u0 + 0.25, u1 - 0.25]) K.box(G, u - 0.12, u + 0.12, -k * 0.7, 0, h - 0.8, h - 0.25, deska); K.box(G, u0, u1, -k, -k + 0.06, h, h + 0.95, zab); for (const u of [u0, u1 - 0.06]) K.box(G, u, u + 0.06, -k, 0, h, h + 0.95, zab); };
  const ZED = '#ddb673', SVET = '#eadfc2', ZAD = '#e9dcc0', SOKL = '#b08a5c', BRID = '#474c54', PLECH = '#69737c', PLECH2 = '#7b8078', SKLO = '#3b4552', BILA = '#f3f0e8', ZAB = '#3a3b3e', DVERE = '#40302a';
  const E = 17.4, H = 22.0, EZ = 18.9, P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35), PO = [A, B, [L, D], [0, D]];
  K.hranol(G, P, DNO, 0.6, SOKL, { vicko: false });
  K.hranol(G, P, 0.6, E, ZED, { vicko: BRID });
  K.box(G, 0.02, L - 0.02, D - 0.06, D + 0.04, 0.6, EZ, ZAD);
  // střecha
  rez(0, L, [[-0.45, E], [6.3, H], [D + 0.35, EZ - 0.1]], [BRID, PLECH], E, ZAD);
  K.tram(G, [0, 6.3, H + 0.04], [L, 6.3, H + 0.04], 0.3, 0.12, '#3f444b');
  K.box(G, 0, L, D + 0.2, D + 0.38, EZ - 0.28, EZ - 0.08, '#b9b4a8');
  const zr = (t) => H + (t - 6.3) * (EZ - 0.1 - H) / (D + 0.35 - 6.3);
  for (const [s, t0, t1] of [[2.3, 9.2, 12.4], [6.6, 8.9, 12.1], [10.8, 8.0, 11.0]]) {      // široké pultové vikýře dozadu
    const h = zr(t0) + 0.12, hf = h - 0.35;
    K.box(G, s - 1.45, s + 1.45, t0, t1, zr(t1) - 0.3, hf, ZAD);
    K.quad('R', G, [s - 1.65, t0 - 0.5, h + 0.1], [s + 1.65, t0 - 0.5, h + 0.1], [s + 1.65, t1 + 0.25, hf], [s - 1.65, t1 + 0.25, hf], PLECH2);
    K.box(G, s - 1.65, s + 1.65, t1 + 0.12, t1 + 0.25, hf - 0.14, hf, '#565b5e');
    K.okna(G, [s + 1.45, t1], [s - 1.45, t1], { pocet: 2, okraj: 0.3, sirka: 0.95, rady: [[zr(t1) + 0.12, hf - 0.15]], sklo: SKLO, ram: BILA, ramS: 0.08, parapet: false });
  }
  for (const s of [2.7, 6.7, 10.6]) komin(s, 6.5, 1.0, 0.6, H - 0.8, H + 1.5, '#d8d3c8');
  komin(4.6, 9.4, 0.7, 0.6, H - 2.2, H + 0.7, '#d8d3c8'); komin(12.0, 8.4, 0.6, 0.6, H - 1.6, H + 0.8, '#d8d3c8');
  const fr = (t) => E + (t + 0.45) * (H - E) / 6.75 + 0.06;                              // střešní okna vpředu
  for (const s of [4.7, 8.6, 12.4]) K.quad('X', G, [s - 0.4, 4.6, fr(4.6)], [s + 0.4, 4.6, fr(4.6)], [s + 0.4, 5.6, fr(5.6)], [s - 0.4, 5.6, fr(5.6)], '#9aa5ad');
  // zadní stěna: 5 os
  K.okna(G, ZA, ZB, { pozice: [1.5, 4.0, 6.6, 9.2, 11.8], pocet: 5, sirka: 1.05, rady: [[5.6, 7.5], [9.6, 11.4], [13.5, 15.2]], sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, od: 0.08 });
  K.okna(G, ZA, ZB, { pozice: [1.5, 6.6, 11.8], pocet: 3, sirka: 0.9, rady: [[16.9, 17.9]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.08 });
  K.okna(G, ZA, ZB, { pozice: [4.0, 9.2], pocet: 2, sirka: 0.95, rady: [[3.1, 4.3]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false, od: 0.08 });
  // průčelí
  const OSY = [1.45, 3.65, 5.95, 7.35, 9.65, 11.85];
  const okno = (pz, rady, o = {}) => K.okna(G, A, B, { pozice: pz, pocet: pz.length, sirka: 0.95, rady, sklo: SKLO, ram: SVET, ramS: 0.22, pricle: BILA, parapet: false, ...o });
  okno(OSY, [[5.7, 7.6], [9.6, 11.5], [13.5, 15.4]]); okno([1.45, 3.65, 9.65, 11.85], [[1.6, 3.2]], { oblouk: 'pul' });
  K.dvere(G, A, B, 6.65, 1.3, 2.9, { barva: DVERE, ram: SVET, ramS: 0.3, oblouk: 'pul' });
  K.pasy(G, A, B, 0.7, 4.4, 0.6, K.sv(ZED, 0.9));
  for (const h of [4.7, 8.6, 12.9]) K.box(G, 0, L, -0.22, 0, h, h + 0.3, SVET);
  for (const u of [1.45, 3.65, 9.65, 11.85]) K.profil(G, [u - 0.95, 0], [u + 0.95, 0], [[0, 12.1], [1.9, 12.1], [0.95, 12.6]], 0.22, SVET);
  K.profil(G, [5.1, 0], [8.2, 0], [[0, 12.1], [3.1, 12.1], [1.55, 12.75]], 0.25, SVET);
  for (const u of [0.25, 2.55, 4.7, 8.6, 10.75, L - 0.25]) K.box(G, u - 0.17, u + 0.17, -0.12, 0, 5.0, 16.2, SVET);
  K.rimsa(G, PO, E - 0.9, 0.35, 0.12, SVET); K.box(G, 0, L, -0.6, 0, E - 0.35, E, SVET);
  for (let u = 0.6; u < L; u += 1.2) K.box(G, u - 0.1, u + 0.1, -0.5, 0, E - 0.85, E - 0.35, SVET);
  balkon(5.2, 8.1, 5.0, 1.0, SVET, ZAB); balkon(5.2, 8.1, 8.9, 1.0, SVET, ZAB);
  for (const [u, wd] of [[2.4, 1.8], [6.65, 1.15], [10.9, 1.8]]) K.vikyr(G, u, 0.35, Math.PI, wd, 3.4, E + 0.1, 1.7, BILA, BRID, { ram: null });
}
