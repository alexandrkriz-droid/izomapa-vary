// Přízemní restaurace a terasa před sanatoriem Kriváň (budova bez adresy před čp. 800 a 360). Není to samostatný dům: před východní
// částí 800 (půdorys z dat) je nízká podnož s terasou, balustrádou a slunečníky, před 360 na ni navazuje dřevěná prosklená zimní
// zahrada s plochou střechou a vstupem se stříškou, na žlutorůžovém soklu s okny obchůdků.
// Podle fotek z Commons (106, 113, 01 u čp. 800), ortofota (tmavá plochá střecha až za roh 360) a laseru DMP 1G (terasa ~380,
// střecha zimní zahrady ~384, ulice ~377,5 m n. m.). Výška 16 m v datech je chybná (body patří mansardě domu za ní).
// ---- společný základ (stejný v modelech 800, 360 a přízemní restaurace 84681878), aby stavby výškově navazovaly
// Rámec N: s podél severního průčelí od SV rohu 360 k nároží 800 (k SZ), t dovnitř bloku; rámec R: s podél Sadové od hranice
// 800/787 k JZ (nároží s −24,6), t dovnitř. h = 0 je úroveň terasy sanatoria (380 m n. m.), ukotvená nad chodníkem u nároží.
function krivan(M, K) {
  const w = (x, y) => [x - (M.data.ram.x - M.ram.x), y - (M.data.ram.y - M.ram.y)], n = w(1253.19, 1375.74), r = w(1192.73, 1369.56);
  const zs = K.vyska(...K.svet.sub(r[0], r[1], -2.20289).xy(-26, -1)) + 1.6 - M.g;
  return { N: K.svet.sub(n[0], n[1], 2.8471, zs), R: K.svet.sub(r[0], r[1], -2.20289, zs), DNO: Math.min(K.dno - zs, -4) };
}
function balkon(K, G, s0, s1, h, v, o = {}) {
  const Z = o.zab || '#2c2d30', B = o.deska || '#f3ead8', t0 = o.t || 0;
  K.box(G, s0, s1, t0 - v, t0, h - 0.24, h, B, { dno: true });
  for (let i = 0, n = Math.max(2, Math.round((s1 - s0) / 1.9)); i < n; i++) { const s = s0 + 0.3 + (s1 - s0 - 0.6) * i / (n - 1); K.box(G, s - 0.16, s + 0.16, t0 - v * 0.75, t0, h - 0.75, h - 0.24, B, { dno: true }); }
  K.box(G, s0, s1, t0 - v, t0 - v + 0.06, h + 0.92, h + 1.0, Z);
  for (const s of [s0, s1 - 0.06]) K.box(G, s, s + 0.06, t0 - v, t0, h + 0.92, h + 1.0, Z);
  for (let s = s0; s <= s1 - 0.05; s += 0.3) K.box(G, s, s + 0.05, t0 - v, t0 - v + 0.05, h, h + 0.95, Z);
}
const fronton = (K, G, s, t, w, h, v, col) => K.profil(G, [s - w / 2, t], [s + w / 2, t], [[0, h], [w, h], [w / 2, h + v]], 0.18, col, { od: 0 });
// okna a štuk jednoho průčelí: osy v rámci G, líc t, patra RADY
function osyOken(K, G, osy, t, o) {
  const A = [osy[0] - 1.5, t], B = [osy[osy.length - 1] + 1.5, t], poz = osy.map((s) => s - A[0]), { STUK, ZED, RADY } = o, sirka = o.sirka || 1.15;
  K.okna(G, A, B, { pozice: poz, pocet: osy.length, sirka, rady: RADY, sklo: '#3b4552', ram: STUK, ramS: 0.2, parapet: true, pricle: STUK });
  for (const s of osy) {
    if (o.front !== undefined) fronton(K, G, s, t, sirka + 0.85, RADY[o.front][1] + 0.28, 0.55, STUK);
    RADY.forEach(([h0, h1], i) => { K.box(G, s - sirka / 2, s + sirka / 2, t - 0.07, t, h0 - 0.75, h0 - 0.25, K.sv(ZED, 1.06)); if (i !== o.front) K.box(G, s - sirka / 2 - 0.35, s + sirka / 2 + 0.35, t - 0.18, t, h1 + 0.25, h1 + 0.42, STUK); });
  }
}
function rimsy(K, G, s0, s1, t, E, STUK, ZED) {
  K.box(G, s0, s1, t - 0.25, t, 4.6, 5.0, STUK); K.box(G, s0, s1, t - 0.16, t, 9.0, 9.25, STUK); K.box(G, s0, s1, t - 0.1, t, 9.25, 9.7, K.sv(STUK, 0.96)); K.box(G, s0, s1, t - 0.12, t, 13.2, 13.35, STUK);
  K.box(G, s0, s1, t - 0.1, t, 17.6, 18.4, K.sv(ZED, 1.07)); K.box(G, s0, s1, t - 0.6, t, E - 0.75, E, STUK, { dno: true });
  for (let s = s0 + 0.45; s < s1; s += 0.92) K.box(G, s - 0.13, s + 0.13, t - 0.45, t, E - 1.3, E - 0.75, STUK, { dno: true });
}
const mansOkno = (K, G, s, t, E) => { K.box(G, s - 0.75, s + 0.75, t, t + 1.4, E + 0.55, E + 2.5, '#38302d', { top: '#38302d' }); K.okna(G, [s - 0.75, t], [s + 0.75, t], { pocet: 1, sirka: 1.0, rady: [[E + 0.8, E + 2.15]], sklo: '#55636f', ram: '#e8e2d4', ramS: 0.1, parapet: false }); };
export default function (M, K) {
  const { N, DNO } = krivan(M, K);
  const SOKL = '#d9b48f', STUK = '#f3ead8', DREVO = '#7a4e33', SKLO = '#4b5a63', STR = '#565b60', DLAZ = '#c6bcae', S0 = -4.2, SM = 22.3, S1 = 37.4, T = -6.8;
  const zem = K.vyskaF(N, 37, T - 0.5);
  K.box(N, S0, S1, T, 0.05, DNO, 0.1, SOKL, { top: DLAZ }); K.box(N, S0, S1, T - 0.12, T, -0.15, 0.12, STUK);
  K.okna(N, [SM, T], [S1, T], { pocet: 5, sirka: 1.7, okraj: 0.8, rady: [[Math.max(zem + 0.1, -2.2), -0.45]], sklo: '#2f3b45', ram: STUK, ramS: 0.12, parapet: false, sviti: 0.7 });
  // balustráda se sloupky a černým zábradlím podél terasy
  for (let s = SM + 0.4; s <= S1; s += 2.1) { K.box(N, s - 0.18, s + 0.18, T, T + 0.36, 0.1, 1.25, STUK); if (s + 2 < S1) { K.box(N, s, s + 2.1, T + 0.14, T + 0.2, 0.98, 1.06, '#2c2d30'); for (let u = 0.4; u < 1.9; u += 0.3) K.box(N, s + u, s + u + 0.05, T + 0.14, T + 0.19, 0.1, 1.0, '#2c2d30'); } }
  // slunečníky a stolky
  [[25, -4.6, '#d9c27a'], [28.2, -4.4, '#6f8f84'], [31.4, -4.7, '#d9c27a'], [34.4, -4.4, '#ece5d4']].forEach(([s, t, c]) => {
    K.jehlan(N, s, t, 1.6, 0.05, 2.4, 3.0, 8, c, { buf: 'X' }); K.box(N, s - 0.04, s + 0.04, t - 0.04, t + 0.04, 0.1, 2.5, '#8d8f8f'); K.valec(N, s, t, 0.5, 0.75, 0.85, 6, '#e9e4da');
  });
  // zimní zahrada: dřevěná okna mezi světlými sloupky, plochá střecha
  const T1 = T + 0.7, H = 3.9;
  K.box(N, S0, SM, T1, 0.02, 0.1, H, DREVO); K.box(N, S0 - 0.3, SM + 0.3, T1 - 0.35, 0.03, H - 0.45, H + 0.05, STUK, { dno: true, top: STR });
  K.okna(N, [S0, T1], [SM, T1], { pocet: 11, sirka: 1.85, okraj: 0.35, rady: [[0.75, 2.5], [2.65, 3.3]], sklo: SKLO, ram: '#8f6040', ramS: 0.08, parapet: false, pricle: '#8f6040', sviti: 0.85, vynech: [6] });
  K.pilastry(N, [S0, T1], [SM, T1], Array.from({ length: 6 }, (_, i) => 0.2 + i * 5.22), 0.36, 0.14, 0.1, H - 0.45, STUK);
  for (const [a, b] of [[[S0, 0], [S0, T1]], [[SM, T1], [SM, 0]]]) K.okna(N, a, b, { pocet: 2, sirka: 2.0, okraj: 0.5, rady: [[0.75, 3.2]], sklo: SKLO, ram: '#8f6040', ramS: 0.08, parapet: false, pricle: '#8f6040', sviti: 0.85 });
  // vstup se stříškou, truhlíky s květinami
  const sv = 11.4;
  K.box(N, sv - 1.7, sv + 1.7, T - 0.9, T1, H - 0.6, H + 0.55, STUK, { dno: true, top: STR }); for (const s of [sv - 1.5, sv + 1.5]) K.box(N, s - 0.2, s + 0.2, T - 0.7, T - 0.3, DNO, H - 0.6, STUK);
  K.dvere(N, [S0, T1], [SM, T1], sv - S0, 1.8, 2.8, { h0: 0.1, barva: '#5a3a28', ram: '#8f6040', ramS: 0.12, od: 0.1 });
  for (let s = S0 + 0.6; s < SM; s += 1.5) if (Math.abs(s - sv) > 1.8) K.box(N, s, s + 0.9, T - 0.05, T + 0.3, 0.1, 0.55, K.sezona === 'winter' ? '#6d5a48' : '#b4574a', { top: K.sezona === 'winter' ? '#6d5a48' : '#c2665a' });
  for (const s of [1, 9, 17]) K.box(N, s, s + 1.1, -4.2, -3.1, H, H + 0.4, '#8b8f92');
}
