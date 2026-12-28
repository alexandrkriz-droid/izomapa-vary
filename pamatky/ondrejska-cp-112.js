// Ondřejská 112: krémový secesní dům s lososovými poli a červenými římsami, dva zvlněné štíty s mušlemi na vrcholu, mezi nimi vikýř
// s nízkým frontonem, nahoře 4 oblouková okna (krajní široká), pod nimi krajní osy sdružené, červená střecha.
// Podle fotek 127, 129, 131 (Commons), přízemí za stromy a jižním sousedem je odhad.
export default function (M, K) {
  const CELO = [1456, 1373.22, 1459.98, 1360.35], Z0 = 16.6, H = 13.7, V = 4.8;
  const ZED = '#e3cfa8', BILA = '#ead9b6', STR = '#a2473d', SOKL = '#b89a80', POLE = '#cf9c7c', RUDA = '#8a3b33';
  // ===== rámec G: s podél uličního průčelí od SZ nároží k JZ, t dovnitř bloku (V), h = 0 na terénu mapy u průčelí
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const NW = [CELO[0] - OX, CELO[1] - OY], SW = [CELO[2] - OX, CELO[3] - OY];
  const L = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]), G = K.ramec(NW[0], NW[1], Z0, Math.atan2(SW[1] - NW[1], SW[0] - NW[0]));
  const DNO = Math.min(M.b - Z0, -3), P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.3);
  const naj = (f) => P.reduce((a, b) => (f(b) > f(a) ? b : a)), Q = [[0, 0], [L, 0], naj(([s, t]) => s + t), naj(([s, t]) => t - s)];
  const D = (Q[2][1] + Q[3][1]) / 2, HR = 0.45, lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const o = { sirka: 1.05, sklo: '#4b5763', ram: BILA, ramS: 0.13, pricle: '#efece4', parapet: true };
  const okna = (us, rady, x = {}) => K.okna(G, [0, 0], [L, 0], { ...o, pozice: us, pocet: us.length, rady, ...x });
  const nad = (us, h, w = 1.6, k = 0.16) => { for (const u of us) K.box(G, u - w / 2, u + w / 2, -k, 0, h, h + 0.16, BILA); };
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
  strecha(H, V, STR, '#cdb797');
  const f = (a, b, h0, h1, col = POLE) => K.box(G, a, b, -0.035, 0, h0, h1, col), u = [2.25, 5.3, L - 5.3, L - 2.25];
  // lososová pole: pás u horního patra a svislé pruhy mezi osami, v nich světlé výplně
  f(0.1, L - 0.1, H - 3.55, H - 0.95); for (const x of [0.55, 3.8, L / 2, L - 3.8, L - 0.55]) K.box(G, x - 0.24, x + 0.24, -0.06, 0, H - 3.0, H - 1.5, BILA);
  for (const x of [0.45, 3.85, L / 2, L - 3.85, L - 0.45]) { f(x - 0.32, x + 0.32, H - 10.2, H - 3.85); K.box(G, x - 0.2, x + 0.2, -0.1, 0, H - 4.7, H - 4.3, BILA); }
  for (const x of u) f(x - 0.95, x + 0.95, H - 7.55, H - 6.95, '#c48e70');
  rim(0.85, 0.15, 0.1, BILA); rim(H - 10.3, 0.2, 0.14, RUDA); rim(H - 3.8, 0.24, 0.16, RUDA); rim(H - 0.95, 0.14, 0.1, BILA); rim(H - 0.35, 0.4, 0.42, RUDA);
  const TM = { ram: BILA, pricle: '#7a4a38' }, R = [[H - 6.4, H - 4.7], [H - 9.7, H - 7.8], [H - 12.9, H - 10.9]];
  okna([u[0], u[3]], [[H - 3.2, H - 1.75]], { ...TM, sirka: 1.95, oblouk: 'seg' }); okna([u[1], u[2]], [[H - 3.2, H - 1.75]], { ...TM, sirka: 1.15, oblouk: 'pul' });
  okna([u[0] - 0.6, u[0] + 0.6, u[3] - 0.6, u[3] + 0.6], R.slice(0, 2), { ...TM, sirka: 0.85, ramS: 0.1 }); okna([u[1], u[2]], R.slice(0, 2), { ...TM, sirka: 1.15 });
  okna([u[0], u[1], u[3]], [R[2]], { ...TM, sirka: 1.3, oblouk: 'seg' }); K.dvere(G, [0, 0], [L, 0], u[2], 1.4, 2.6, { h0: 0, oblouk: 'pul', ram: BILA });
  nad([u[0], u[3]], H - 4.4, 2.3); nad([u[1], u[2]], H - 4.4, 1.5);
  // ===== štíty s mušlemi a střední vikýř
  for (const x of [u[0] + 0.1, u[3] - 0.1]) {
    const w = 4.4;
    stit(x - w / 2, x + w / 2, H, V, [[0, 1.6], [0.06, 1.7], [0.14, 2.2], [0.21, 3.2], [0.29, 4.1], [0.4, 4.6], [0.6, 4.6], [0.71, 4.1], [0.79, 3.2], [0.86, 2.2], [0.94, 1.7], [1, 1.6]], 1.6, 2.6, STR);
    okna([x], [[H + 0.6, H + 1.95]], { ...TM, sirka: 1.0, oblouk: 'seg', od: 0.1 });
    K.profil(G, [x - 0.95, 0], [x + 0.95, 0], [[0.65, H + 3.8], [1.25, H + 3.8], [1.55, H + 4.7], [1.6, H + 5.3], [1.3, H + 5.75], [0.95, H + 5.9], [0.6, H + 5.75], [0.3, H + 5.3], [0.35, H + 4.7]], 0.35, '#bba67f', { od: 0.05 });
    for (const [d, h] of [[-0.42, 5.4], [0, 5.65], [0.42, 5.4]]) K.tram(G, [x, -0.44, H + 4.0], [x + d, -0.44, H + h], 0.09, 0.09, '#8f7c5c');
  }
  K.box(G, L / 2 - 1.55, L / 2 + 1.55, 0.05, tr(2.2, V) + 0.4, H, H + 2.2, ZED); K.box(G, L / 2 - 1.7, L / 2 + 1.7, -0.12, 0.2, H + 2.1, H + 2.28, BILA);
  K.sedlo(G, L / 2 - 1.55, L / 2 + 1.55, 0.05, tr(3.0, V) + 0.2, H + 2.25, 0.85, STR, { osa: 't', presah: 0.12, stit: ZED, tasky: false });
  K.okna(G, [0, 0.05], [L, 0.05], { ...o, ...TM, sirka: 0.8, pozice: [L / 2 - 0.65, L / 2 + 0.65], pocet: 2, rady: [[H + 0.35, H + 1.85]] });
  komin(0.9, 7.4, H + V + 0.9, 1.3); komin(5.4, 7.6, H + V + 0.7); komin(L - 1.0, 7.0, H + V + 1.3, 0.8, 1.0);
  dvur(4, [[H - 3.1, H - 1.2], ...R]);
}
