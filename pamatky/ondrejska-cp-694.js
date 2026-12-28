// Ondřejská 694: okrový dům o 4 osách v souvislé řadě, dva zděné štítové vikýře po stranách, mezi nimi nízký vikýř se dvěma okny,
// tmavě šedá střecha, konzoly pod kordonem 3. patra. Podle fotek 126, 127, 128 (Commons) a ortofota; přízemí za stromy je odhad.
export default function (M, K) {
  const CELO = [1448.32, 1398.75, 1452.11, 1386.24], Z0 = 17.3, H = 14.3, V = 4.9;
  const ZED = '#d4bd87', BILA = '#c6ad76', STR = '#565b63', SOKL = '#a79674';
  // ===== rámec G: s podél uličního průčelí od SZ nároží k JZ, t dovnitř bloku (V), h = 0 na terénu mapy u průčelí
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const NW = [CELO[0] - OX, CELO[1] - OY], SW = [CELO[2] - OX, CELO[3] - OY];
  const L = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]), G = K.ramec(NW[0], NW[1], Z0, Math.atan2(SW[1] - NW[1], SW[0] - NW[0]));
  const DNO = Math.min(M.b - Z0, -3), P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const naj = (f) => P.reduce((a, b) => (f(b) > f(a) ? b : a)), Q = [[0, 0], [L, 0], naj(([s, t]) => s + t), naj(([s, t]) => t - s)];
  const D = (Q[2][1] + Q[3][1]) / 2, HR = 0.45, lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const o = { sirka: 1.05, sklo: '#4b5763', ram: BILA, ramS: 0.13, pricle: '#efece4', parapet: true };
  const okna = (us, rady, x = {}) => K.okna(G, [0, 0], [L, 0], { ...o, pozice: us, pocet: us.length, rady, ...x });
  const rim = (h, v, p, col, top) => K.box(G, 0, L, -p, 0.02, h, h + v, col, { top });   // římsa jen v líci průčelí
  // sedlová střecha s hřebenem podél ulice, holé štítové zdi s nízkou požární atikou
  const strecha = (E, V, col, stit) => {
    const k = 0.35 * V / (HR * D), aw = [1, Z0 + E + V, Z0 + E, 0], r0 = lerp(Q[0], Q[3], HR), r1 = lerp(Q[1], Q[2], HR);
    K.quad('R', G, [0, -0.38, E + 0.07], [L, -0.38, E + 0.07], [...r1, E + V], [...r0, E + V], col, aw);
    K.quad('R', G, [Q[2][0], Q[2][1] + 0.35, E - k], [Q[3][0], Q[3][1] + 0.35, E - k], [...r0, E + V], [...r1, E + V], col, aw);
    for (const [a, b, m] of [[Q[1], Q[2], HR], [Q[3], Q[0], 1 - HR]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); K.profil(G, a, b, [[0, E - 0.3], [l, E - 0.3], [l, E + 0.2], [l * m, E + V + 0.22], [0, E + 0.2]], 0.32, stit, { od: -0.3 }); }
  };
  const tr = (h, V) => Math.min(HR * D, h / V * HR * D);            // hloubka, ve které střecha dosáhne výšky h nad okapem
  // zděný štít průčelí s obrysem prof ([u od kraje, h nad okapem]) a stříškou za ním
  const stit = (u0, u1, E, V, prof, hr, hv, col) => {
    const w = u1 - u0, pr = prof.map(([u, h]) => [u * w, E + h]);
    K.profil(G, [u0, 0], [u1, 0], [[0, E - 0.1], ...pr, [w, E - 0.1]], 0.4, ZED, { od: -0.35 });
    K.lem(G, [u0, 0], [u1, 0], pr, BILA, 0.16, 0.6, -0.42);
    K.box(G, u0 + 0.15, u1 - 0.15, 0.3, tr(hr, V) + 0.4, E, E + hr, ZED);
    K.sedlo(G, u0 + 0.15, u1 - 0.15, 0.3, tr(hr + hv, V) + 0.2, E + hr, hv, col, { osa: 't', presah: 0.08, stit: ZED, tasky: false });
  };
  const komin = (s, t, h, w = 0.9, d = 0.6, col = '#c9c3b5') => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h - 4.5, h, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h, h + 0.15, '#6a6862'); };
  // dvorní stěna: prostá okna jen nad terénem svahu
  const dvur = (n, rady) => { const ter = K.vyskaF(G, L / 2, D + 1); K.okna(G, Q[2], Q[3], { ...o, sirka: 0.95, ramS: 0.08, okraj: 1.4, pocet: n, rady: rady.filter(([h]) => h > ter + 0.6) }); };
  K.hranol(G, P, DNO, 0.9, SOKL, { vicko: false }); K.hranol(G, P, 0.9, H, ZED, { vicko: STR });
  rim(0.85, 0.15, 0.1, BILA); rim(H - 10.35, 0.2, 0.14, BILA); rim(H - 3.75, 0.22, 0.2, BILA); rim(H - 0.4, 0.4, 0.42, '#b59c68', STR);
  strecha(H, V, STR, '#a98a72');
  const R = [[H - 3.1, H - 1.1], [H - 6.5, H - 4.5], [H - 9.8, H - 7.8], [H - 13.1, H - 11.0]], TM = { ram: BILA, pricle: '#6d4a40' };
  okna([1.95, L - 1.95], R.slice(0, 3), { ...TM, sirka: 1.35 }); okna([4.95, L - 4.95], R.slice(0, 3), { ...TM, sirka: 1.0 });
  okna([1.95, 4.95, L - 1.95], [R[3]], { ...TM, sirka: 1.2, oblouk: 'seg' }); K.dvere(G, [0, 0], [L, 0], L - 4.95, 1.4, 2.6, { h0: 0, oblouk: 'pul', ram: BILA });
  for (const u of [0.4, 3.4, L - 3.4, L - 0.4]) { K.box(G, u - 0.4, u + 0.4, -0.34, 0, H - 4.25, H - 3.72, '#a58c5c'); K.box(G, u - 0.22, u + 0.22, -0.12, 0, H - 5.7, H - 4.25, BILA); }
  for (const h of [H - 7.35, H - 10.0]) for (const u of [1.95, 4.95, L - 4.95, L - 1.95]) K.box(G, u - 0.35, u + 0.35, -0.08, 0, h, h + 0.3, BILA);
  // ===== střešní štítky: pilíře se stříškami po stranách, trojúhelník s nástavcem
  for (const u of [1.95, L - 1.95]) {
    const w = 3.5;
    stit(u - w / 2, u + w / 2, H, V, [[0, 2.7], [0.16, 2.7], [0.42, 4.0], [0.42, 4.4], [0.58, 4.4], [0.58, 4.0], [0.84, 2.7], [1, 2.7]], 2.6, 1.2, STR);
    okna([u], [[H + 0.45, H + 2.25]], { ...TM, sirka: 1.1, od: 0.1 });
    for (const x of [-1, 1]) K.box(G, u + x * (w / 2 - 0.28) - 0.28, u + x * (w / 2 - 0.28) + 0.28, -0.14, 0.4, H, H + 3.0, ZED);
  }
  K.box(G, L / 2 - 1.45, L / 2 + 1.45, 0.05, tr(2.2, V) + 0.4, H, H + 2.2, ZED); K.profil(G, [L / 2 - 1.5, 0.05], [L / 2 + 1.5, 0.05], [[0, H + 2.15], [3, H + 2.15], [2.4, H + 2.6], [1.5, H + 2.8], [0.6, H + 2.6]], 0.14, ZED, { od: -0.1 });
  K.sedlo(G, L / 2 - 1.45, L / 2 + 1.45, 0.1, tr(2.8, V) + 0.2, H + 2.2, 0.55, STR, { osa: 't', presah: 0.1, stit: ZED, tasky: false });
  K.okna(G, [0, 0.05], [L, 0.05], { ...o, ...TM, sirka: 0.75, pozice: [L / 2 - 0.65, L / 2 + 0.65], pocet: 2, rady: [[H + 0.4, H + 1.9]] });
  komin(3.4, 7.3, H + V + 1.0, 1.2); komin(7.2, 7.4, H + V + 0.8); komin(11.6, 7.6, H + V + 1.0, 1.3);
  dvur(4, R);
}
