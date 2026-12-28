// Ondřejská 114: krémový secesní dům na konci řady. Vlevo široký štít s velkým lososovým obloukem mezi pilíři, vpravo zděný vikýř se
// sdruženým oknem, červená střecha, na jihu holá omšelá štítová zeď nad garážemi s komínem v hřebeni.
// Podle fotek 127, 129, 131 (Commons) je střešní partie; fasádu pod římsou zakrývají domy 108–111, je odhad podle č. p. 112 a 1129.
export default function (M, K) {
  const CELO = [1460.33, 1345.9, 1464.12, 1332.95], Z0 = 15.0, H = 13.3, V = 4.5;
  const ZED = '#e6d8b8', BILA = '#f0e6cc', STR = '#b25a4d', SOKL = '#a4937c', POLE = '#d2a486';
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
  // vikýř v líci průčelí: zděné čelo výšky hb, sedlová stříška výšky v kolmo k ulici
  const vikyr = (u, w, E, V, hb, v, col, x = {}) => {
    const t0 = x.t0 ?? 0.05, zd = x.zed || ZED;
    K.box(G, u - w / 2, u + w / 2, t0, tr(hb, V) + 0.4, E - 0.05, E + hb, zd);
    K.sedlo(G, u - w / 2, u + w / 2, t0, tr(hb + v, V) + 0.2, E + hb, v, col, { osa: 't', presah: x.presah ?? 0.18, stit: zd, tasky: false });
    const n = x.n || 1, sir = x.sirka || 0.9, r = x.roztec || 1.2;
    K.okna(G, [0, t0], [L, t0], { ...o, sirka: sir, pocet: n, pozice: Array.from({ length: n }, (_, i) => u + (i - (n - 1) / 2) * r), rady: [[E + (x.h0 ?? 0.6), E + (x.h1 ?? hb - 0.35)]], oblouk: x.oblouk, ramS: 0.1 });
  };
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
  K.quad('X', G, [Q[1][0] + 0.02, Q[1][1], DNO], [Q[2][0] + 0.02, Q[2][1], DNO], [Q[2][0] + 0.02, Q[2][1], H - 0.3], [Q[1][0] + 0.02, Q[1][1], H - 0.3], '#c4b89f');
  strecha(H, V, STR, '#c4b89f');
  rim(0.85, 0.15, 0.1, BILA); rim(H - 9.8, 0.2, 0.14, BILA); rim(H - 3.6, 0.22, 0.16, BILA); rim(H - 0.35, 0.4, 0.42, BILA, '#8f8a80');
  const u = [2.2, 5.3, 8.3, L - 2.1], TM = { ram: BILA }, R = [[H - 3.0, H - 1.2], [H - 6.2, H - 4.4], [H - 9.3, H - 7.4], [H - 12.4, H - 10.5]];
  K.box(G, 0.1, L - 0.1, -0.035, 0, H - 3.4, H - 0.8, POLE); for (const x of [0.5, 3.75, 6.8, 9.9, L - 0.4]) { K.box(G, x - 0.22, x + 0.22, -0.06, 0, H - 2.9, H - 1.2, BILA); K.box(G, x - 0.3, x + 0.3, -0.035, 0, H - 9.6, H - 3.7, POLE); }
  okna(u, [R[0]], { ...TM, sirka: 1.15, oblouk: 'pul' }); okna(u, R.slice(1, 3), { ...TM, sirka: 1.2 }); okna([u[0], u[1], u[3]], [R[3]], { ...TM, sirka: 1.25, oblouk: 'seg' });
  K.dvere(G, [0, 0], [L, 0], u[2], 1.4, 2.6, { h0: 0, oblouk: 'pul', ram: BILA }); nad(u, H - 4.1); nad(u, H - 7.1);
  // ===== obloukový štít mezi pilíři
  {
    const a = 0.6, b = 7.0, w = b - a, ob = (r0, h0, m = 10) => Array.from({ length: m + 1 }, (_, i) => { const q = Math.PI * (1 - i / m); return [w / 2 + Math.cos(q) * r0, H + h0 + Math.sin(q) * r0 * 0.8]; });
    stit(a, b, H, V, [[0, 1.9], [0.1, 1.95], [0.17, 2.7], [0.27, 3.5], [0.4, 3.95], [0.6, 3.95], [0.73, 3.5], [0.83, 2.7], [0.9, 1.95], [1, 1.9]], 1.7, 2.1, STR);
    K.profil(G, [a, 0], [b, 0], [...ob(2.45, 1.35), ...ob(1.8, 1.35).reverse()], 0.12, POLE, { od: 0.05 });
    for (const x of [a + 0.25, b - 0.25]) { K.box(G, x - 0.38, x + 0.38, -0.2, 0.5, H, H + 2.9, ZED); K.box(G, x - 0.46, x + 0.46, -0.28, 0.58, H + 2.9, H + 3.1, BILA); }
    okna([(a + b) / 2 - 1.0, (a + b) / 2 + 1.0], [[H + 0.55, H + 2.1]], { ...TM, sirka: 0.95, od: 0.1 });
  }
  vikyr(L - 2.9, 3.1, H, V, 2.3, 0.9, STR, { n: 2, sirka: 0.8, roztec: 1.1, h1: 1.9 }); K.box(G, L - 4.55, L - 1.25, -0.12, 0.1, H + 2.2, H + 2.4, BILA);
  K.profil(G, [L - 4.3, 0], [L - 1.5, 0], [[0, H + 2.4], [2.8, H + 2.4], [2.2, H + 2.95], [1.4, H + 3.15], [0.6, H + 2.95]], 0.12, BILA);
  komin(3.2, 7.0, H + V + 0.8); komin(8.0, 7.2, H + V + 0.8, 1.2); komin(L - 0.45, HR * D, H + V + 1.4, 0.7, 1.5, '#b3a78f');
  dvur(4, R);
}
