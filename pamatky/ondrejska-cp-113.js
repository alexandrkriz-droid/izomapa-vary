// Ondřejská 113: okrový secesní dům, uprostřed velký zvlněný štít s reliéfem, po stranách dva menší oblé štítky, pod štítem
// dvoupatrový trojboký arkýř s užším horním dílem a hnědočervenou stříškou, tmavě červená střecha. Podle fotek 126, 127, 130 (Commons).
export default function (M, K) {
  const CELO = [1452.18, 1385.93, 1456, 1373.22], Z0 = 16.9, H = 14.0, V = 4.9;
  const ZED = '#cbad72', BILA = '#dcc48e', STR = '#7f382d', SOKL = '#9c8a68', TMA = '#a88e5b';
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
  rim(0.85, 0.15, 0.1, TMA); rim(H - 10.3, 0.2, 0.14, TMA); rim(H - 3.6, 0.2, 0.18, TMA); rim(H - 0.4, 0.4, 0.42, '#6f6656', '#7b7f82');
  strecha(H, V, STR, '#b89c78');
  const R = [[H - 3.0, H - 1.0], [H - 6.4, H - 4.4], [H - 9.7, H - 7.7], [H - 12.9, H - 10.9]], W = { sirka: 1.6, pricle: '#efece4' };
  okna([2.0, L - 2.0], R, W); okna([5.2, 8.0], [R[3]]);
  for (const u of [2.0, L - 2.0]) { K.profil(G, [u - 1.1, 0], [u + 1.1, 0], [[0, H - 7.5], [2.2, H - 7.5], [1.75, H - 7.05], [1.1, H - 6.9], [0.45, H - 7.05]], 0.16, TMA); K.box(G, u - 0.75, u + 0.75, -0.08, 0, H - 4.2, H - 3.95, BILA); }
  K.pilastry(G, [0, 0], [L, 0], [0.45, L - 0.45], 0.5, 0.08, H - 10, H - 0.5, BILA);
  // ===== arkýř: dvě patra široká, třetí užší s vlastní stříškou
  {
    const a0 = 3.9, a1 = 9.4, k = 1.0, h0 = H - 10.3, h1 = H - 3.45, A = [[a0, 0], [a0 + 0.9, -k], [a1 - 1.4, -k], [a1, 0]];
    K.hranol(G, A, h0, h1, ZED, { vicko: '#6b3a30' }); K.rimsa(G, A, h1 - 0.22, 0.22, 0.14, TMA); K.rimsa(G, A, h0, 0.25, 0.1, TMA); K.rimsa(G, A, H - 7.05, 0.18, 0.1, TMA);
    for (const u of [a0 + 1.0, a1 - 1.6]) K.jehlan(G, u, -0.35, 0.2, 0.55, h0 - 1.0, h0, 6, TMA, { buf: 'X' });
    const m = a1 - 1.4 - a0 - 0.9;
    K.okna(G, A[1], A[2], { ...o, pocet: 2, pozice: [m * 0.27, m * 0.73], sirka: 1.0, rady: R.slice(1, 3) }); K.okna(G, A[2], A[3], { ...o, pocet: 1, sirka: 0.75, rady: R.slice(1, 3) }); K.okna(G, A[0], A[1], { ...o, pocet: 1, sirka: 0.6, rady: R.slice(1, 3) });
    const b0 = a0 + 0.7, b1 = a1 - 1.5, U = [[b0, 0], [b0, -0.8], [b1, -0.8], [b1, 0]], he = H - 0.75, n = b1 - b0;
    K.hranol(G, U, h1, he, ZED, { vicko: false }); K.okna(G, U[1], U[2], { ...o, pocet: 2, pozice: [n * 0.28, n * 0.72], sirka: 0.85, rady: [[h1 + 0.45, H - 1.6]], oblouk: 'pul' });
    const s = (q) => 0.55 * Math.sin(Math.PI * q);                    // vlnovka římsy a prohnutá stříška nad ní
    for (let i = 0; i < 6; i++) { const q0 = i / 6, q1 = (i + 1) / 6, x0 = b0 - 0.2 + (n + 0.4) * q0, x1 = b0 - 0.2 + (n + 0.4) * q1; K.quad('X', G, [x0, -0.8, he - 0.2], [x1, -0.8, he - 0.2], [x1, -0.8, he + s(q1)], [x0, -0.8, he + s(q0)], ZED); K.quad('X', G, [x0, -1.0, he + s(q0) - 0.1], [x1, -1.0, he + s(q1) - 0.1], [x1, -1.0, he + s(q1) + 0.1], [x0, -1.0, he + s(q0) + 0.1], TMA); K.quad('R', G, [x0, -1.0, he + s(q0) + 0.1], [x1, -1.0, he + s(q1) + 0.1], [b0 + 0.5 + (n - 1) * q1, 0, he + 1.6], [b0 + 0.5 + (n - 1) * q0, 0, he + 1.6], '#6b332b'); }
    K.tri('R', G, [b1 + 0.2, -1.0, he], [b1 + 0.2, 0, he], [b1 - 0.5, 0, he + 1.6], '#6b332b'); K.tri('R', G, [b0 - 0.2, 0, he], [b0 - 0.2, -1.0, he], [b0 + 0.5, 0, he + 1.6], '#6b332b');
    K.jehlan(G, a1 - 0.95, -0.3, 0.75, 0.3, h1, h1 + 1.1, 6, '#6b332b', { vicko: true });
  }
  // ===== střední štít s reliéfem a dva oblé štítky
  stit(3.3, 9.9, H, V, [[0, 1.5], [0.07, 1.6], [0.14, 2.1], [0.2, 3.0], [0.27, 4.2], [0.35, 4.9], [0.44, 5.3], [0.44, 5.75], [0.56, 5.75], [0.56, 5.3], [0.65, 4.9], [0.73, 4.2], [0.8, 3.0], [0.86, 2.1], [0.93, 1.6], [1, 1.5]], 1.5, 3.1, STR);
  okna([5.2, 8.0], [[H + 0.75, H + 2.0]], { sirka: 0.95, oblouk: 'pul', od: 0.1 });
  K.profil(G, [5.5, 0], [7.7, 0], [[0, H + 3.4], [2.2, H + 3.4], [2.0, H + 4.1], [1.5, H + 4.6], [1.1, H + 4.7], [0.7, H + 4.6], [0.2, H + 4.1]], 0.12, '#a99066', { od: 0.05 });
  K.profil(G, [4.6, 0], [8.6, 0], [[0, H + 2.75], [0.7, H + 3.1], [3.3, H + 3.1], [4, H + 2.75], [4, H + 2.9], [3.3, H + 3.25], [0.7, H + 3.25], [0, H + 2.9]], 0.1, BILA, { od: 0.05 });
  for (const [a, b] of [[0.7, 3.2], [L - 3.2, L - 0.7]]) { stit(a, b, H, V, [[0, 1.2], [0.05, 1.7], [0.18, 2.35], [0.38, 2.75], [0.62, 2.75], [0.82, 2.35], [0.95, 1.7], [1, 1.2]], 1.2, 1.2, '#7b7f82'); okna([(a + b) / 2], [[H + 0.5, H + 1.55]], { sirka: 0.85, oblouk: 'pul', od: 0.1 }); }
  for (const u of [0.35, L - 0.35]) K.box(G, u - 0.3, u + 0.3, -0.1, 0.3, H, H + 1.1, ZED);
  komin(4.0, 8.2, H + V + 0.7, 0.8); komin(8.0, 7.4, H + V + 0.9, 0.7, 0.9); komin(11.7, 7.6, H + V + 1.0, 1.4);
  dvur(4, R);
}
