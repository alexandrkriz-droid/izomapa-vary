// Ondřejská 459: bílý dům s červenou střechou hned severně od nárožní věžičky č. p. 1162. Pět zděných vikýřů (prostřední široký se
// dvěma okny), sdružené krajní osy, trojúhelné a rovné nadokenní římsy, světlý kordon. Podle fotek 126 a 128 (Commons) a ortofota;
// spodní dvě patra zakrývá č. p. 751, jsou odhad podle horních.
export default function (M, K) {
  const CELO = [1435.94, 1422.83, 1439.74, 1410.43], Z0 = 17.0, H = 13.1, V = 4.2;
  const ZED = '#e4e1d8', BILA = '#f3f1ea', STR = '#a04a3d', SOKL = '#a9a296';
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
  const troj = (us, h, w = 1.7, v = 0.55) => { for (const u of us) K.profil(G, [u - w / 2, 0], [u + w / 2, 0], [[0, h], [w, h], [w / 2, h + v]], 0.16, BILA); };
  const rim = (h, v, p, col, top) => K.box(G, 0, L, -p, 0.02, h, h + v, col, { top });   // římsa jen v líci průčelí
  // sedlová střecha s hřebenem podél ulice, holé štítové zdi s nízkou požární atikou
  const strecha = (E, V, col, stit) => {
    const k = 0.35 * V / (HR * D), aw = [1, Z0 + E + V, Z0 + E, 0], r0 = lerp(Q[0], Q[3], HR), r1 = lerp(Q[1], Q[2], HR);
    K.quad('R', G, [0, -0.38, E + 0.07], [L, -0.38, E + 0.07], [...r1, E + V], [...r0, E + V], col, aw);
    K.quad('R', G, [Q[2][0], Q[2][1] + 0.35, E - k], [Q[3][0], Q[3][1] + 0.35, E - k], [...r0, E + V], [...r1, E + V], col, aw);
    for (const [a, b, m] of [[Q[1], Q[2], HR], [Q[3], Q[0], 1 - HR]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); K.profil(G, a, b, [[0, E - 0.3], [l, E - 0.3], [l, E + 0.2], [l * m, E + V + 0.22], [0, E + 0.2]], 0.32, stit, { od: -0.3 }); }
  };
  const tr = (h, V) => Math.min(HR * D, h / V * HR * D);            // hloubka, ve které střecha dosáhne výšky h nad okapem
  // vikýř v líci průčelí: zděné čelo výšky hb, sedlová stříška výšky v kolmo k ulici
  const vikyr = (u, w, E, V, hb, v, col, x = {}) => {
    const t0 = x.t0 ?? 0.05, zd = x.zed || ZED;
    K.box(G, u - w / 2, u + w / 2, t0, tr(hb, V) + 0.4, E - 0.05, E + hb, zd);
    K.sedlo(G, u - w / 2, u + w / 2, t0, tr(hb + v, V) + 0.2, E + hb, v, col, { osa: 't', presah: x.presah ?? 0.18, stit: zd, tasky: false });
    const n = x.n || 1, sir = x.sirka || 0.9, r = x.roztec || 1.2;
    K.okna(G, [0, t0], [L, t0], { ...o, sirka: sir, pocet: n, pozice: Array.from({ length: n }, (_, i) => u + (i - (n - 1) / 2) * r), rady: [[E + (x.h0 ?? 0.6), E + (x.h1 ?? hb - 0.35)]], oblouk: x.oblouk, ramS: 0.1 });
  };
  const komin = (s, t, h, w = 0.9, d = 0.6, col = '#c9c3b5') => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h - 4.5, h, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h, h + 0.15, '#6a6862'); };
  // dvorní stěna: prostá okna jen nad terénem svahu
  const dvur = (n, rady) => { const ter = K.vyskaF(G, L / 2, D + 1); K.okna(G, Q[2], Q[3], { ...o, sirka: 0.95, ramS: 0.08, okraj: 1.4, pocet: n, rady: rady.filter(([h]) => h > ter + 0.6) }); };
  K.hranol(G, P, DNO, 1.0, SOKL, { vicko: false }); K.hranol(G, P, 1.0, H, ZED, { vicko: STR });
  strecha(H, V, STR, '#cfc8b8');
  rim(0.95, 0.15, 0.1, BILA); rim(H - 9.6, 0.2, 0.14, BILA); rim(H - 3.35, 0.18, 0.12, BILA); rim(H - 0.35, 0.38, 0.4, BILA, '#8b8f92');
  const R = [[H - 2.75, H - 1.0], [H - 6.0, H - 4.1], [H - 9.1, H - 7.2], [H - 12.0, H - 10.2]], kr = [1.4, 2.6, L - 2.6, L - 1.4], st = [4.85, L / 2, L - 4.85];
  okna(kr, R.slice(0, 3), { sirka: 0.85 }); okna(st, R.slice(0, 3), { sirka: 0.95 }); okna([2.0, 4.85, L - 4.85, L - 2.0], [R[3]], { oblouk: 'seg', sirka: 1.15 });
  K.dvere(G, [0, 0], [L, 0], L / 2, 1.4, 2.5, { h0: 0, oblouk: 'pul', ram: BILA });
  nad([2.0, L - 2.0], H - 3.85, 2.4); troj(st, H - 3.95, 1.5, 0.45); nad([2.0, L - 2.0], H - 6.95, 2.4); nad(st, H - 6.95, 1.5);
  // ===== pět vikýřů s trojúhelnými štítky
  for (const u of [1.2, 3.35, L - 3.35, L - 1.2]) { vikyr(u, 1.25, H, V, 2.0, 0.55, STR, { sirka: 0.7, h0: 0.35, h1: 1.7 }); K.box(G, u - 0.72, u + 0.72, -0.1, 0.1, H + 1.9, H + 2.04, BILA); }
  vikyr(L / 2, 2.5, H, V, 2.1, 0.8, STR, { n: 2, sirka: 0.75, roztec: 1.05, h0: 0.35, h1: 1.75 }); K.box(G, L / 2 - 1.35, L / 2 + 1.35, -0.12, 0.1, H + 2.0, H + 2.16, BILA);
  komin(3.0, 6.6, H + V + 0.9, 1.0); komin(8.6, 7.0, H + V + 0.8); komin(0.8, 6.2, H + V + 1.0, 0.7, 1.2);
  dvur(4, R);
}
