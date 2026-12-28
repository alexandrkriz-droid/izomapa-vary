// Ondřejská 539: vysoký dům s holou jižní štítovou zdí nad nízkým č. p. 550, na ní stopa po komínu z cihel, tmavá střecha, u okapu
// tři zděné vikýře. Podle fotky 128 (šedohnědý štít za č. p. 1073) a ortofota (tmavá střecha, dnes světlý štít).
// Uliční fasáda není na fotkách vidět, je odhad podle sousedů; laser střechu nemá, výška je z fotky 128 (hřeben ~4 m pod č. p. 1108).
export default function (M, K) {
  const CELO = [1430.95, 1445.6, 1433.49, 1433.98], Z0 = 19.2, H = 12.6, V = 4.6;
  const ZED = '#cabb9c', BILA = '#dcd1b6', STR = '#45484d', SOKL = '#7b6b57', STIT = '#c9baa0';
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
  K.hranol(G, P, DNO, 1.3, SOKL, { vicko: false }); K.hranol(G, P, 1.3, H, ZED, { vicko: STR });
  strecha(H, V, STR, STIT);
  // jižní štít: hladká omítka, stopa po komínu, lem střechy
  {
    const l = Math.hypot(Q[2][0] - Q[1][0], Q[2][1] - Q[1][1]), m = l * HR;
    K.profil(G, Q[1], Q[2], [[0, DNO], [l, DNO], [l, H - 0.28], [0, H - 0.28]], 0.02, STIT);
    K.profil(G, Q[1], Q[2], [[m - 0.45, H - 5.5], [m + 0.45, H - 5.5], [m + 0.45, H + V - 0.35], [m - 0.45, H + V - 0.35]], 0.05, '#a5795c');
    K.lem(G, Q[1], Q[2], [[0, H + 0.2], [m, H + V + 0.22], [l, H + 0.2]], '#6a6862', 0.1, 0.45, -0.38);
  }
  rim(1.25, 0.15, 0.1, BILA); rim(H - 9.25, 0.2, 0.14, BILA); rim(H - 3.3, 0.18, 0.12, BILA); rim(H - 0.35, 0.38, 0.4, BILA, '#7b7f82');
  const R = [[H - 2.7, H - 0.95], [H - 5.85, H - 4.0], [H - 8.8, H - 6.95], [H - 11.3, H - 9.8]], us = [1.6, 4.4, L - 4.4, L - 1.6];
  okna(us, R.slice(0, 3)); okna([us[0], us[2], us[3]], [R[3]], { oblouk: 'seg' }); K.dvere(G, [0, 0], [L, 0], us[1], 1.4, 2.5, { h0: 0, oblouk: 'pul', ram: BILA });
  nad(us, H - 3.8); troj(us, H - 6.75, 1.6, 0.45);
  for (const u of [2.2, L / 2, L - 2.2]) { vikyr(u, 1.5, H, V, 1.9, 0.65, STR, { sirka: 0.85, h0: 0.35, h1: 1.6 }); K.box(G, u - 0.85, u + 0.85, -0.1, 0.1, H + 1.8, H + 1.95, BILA); }
  komin(L - 0.5, D * HR, H + V + 1.1, 0.7, 1.2, '#a07256'); komin(3.2, 6.4, H + V + 0.9, 1.1); komin(8.4, 9.2, H + V - 0.4);
  dvur(3, R);
}
