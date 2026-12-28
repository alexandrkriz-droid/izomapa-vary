// Ondřejská 1162: nárožní dům s věžičkou, výrazná silueta východní řady. Béžová bosovaná fasáda, kamenný sokl, 4 patra, nahoře
// oblouková okna, vlevo sdružená osa pod štítovým vikýřem, dvojitý vikýř, na JZ zkoseném nároží osmiboká věžička se štítky a
// zkoseným tmavým jehlancem s plochým vrškem. Podle fotek 126, 128, 130 (Commons), sokl a dnešní světlejší barva podle 096.
export default function (M, K) {
  const CELO = [1439.81, 1410.08, 1443.45, 1398.89], Z0 = 16.3, H = 16.3, V = 4.9;
  const ZED = '#d3c5a4', BILA = '#bfb08e', STR = '#4b525d', SOKL = '#7d6c57', HR_ = '#7b8a97';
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
  const komin = (s, t, h, w = 0.9, d = 0.6, col = '#c9c3b5') => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h - 4.5, h, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h, h + 0.15, '#6a6862'); };
  // dvorní stěna: prostá okna jen nad terénem svahu
  const dvur = (n, rady) => { const ter = K.vyskaF(G, L / 2, D + 1); K.okna(G, Q[2], Q[3], { ...o, sirka: 0.95, ramS: 0.08, okraj: 1.4, pocet: n, rady: rady.filter(([h]) => h > ter + 0.6) }); };
  K.hranol(G, P, DNO, 1.5, SOKL, { vicko: false }); K.hranol(G, P, 1.5, H, ZED, { vicko: STR });
  const C = naj(([s, t]) => s * 3 - t), PF = [[0, 0], [L, 0], C, lerp(C, Q[2], 0.28), [L - 1, 3], [0, 3]];   // římsy jen kolem uličních stran
  K.rimsa(G, PF, 1.45, 0.2, 0.12, BILA);
  K.rimsa(G, PF, H - 4.15, 0.2, 0.16, BILA); K.rimsa(G, PF, H - 0.95, 0.25, 0.12, BILA); K.rimsa(G, PF, H - 0.4, 0.4, 0.45, '#a99a7a', { top: STR });
  strecha(H, V, STR, '#a98f78');
  // ===== okna: sdružená osa, 2 osy, zkosené nároží a krátký jižní bok
  const R = [[H - 3.4, H - 1.95], [H - 7.1, H - 5.0], [H - 10.8, H - 8.7], [H - 14.3, H - 12.3]], us = [4.4, 7.0, 9.9];
  okna([1.05, 2.15], [R[0]], { sirka: 0.8, oblouk: 'pul' }); okna(us, [R[0]], { oblouk: 'pul' });
  okna([1.05, 2.15], R.slice(1), { sirka: 0.85 }); okna(us, R.slice(1));
  nad([1.6], H - 4.75, 2.5); nad(us, H - 4.75); nad([1.6], H - 8.45, 2.5); nad(us, H - 8.45);
  for (const h of [H - 7.95, H - 11.65]) for (const u of [1.6, ...us]) K.box(G, u - (u < 2 ? 1.1 : 0.7), u + (u < 2 ? 1.1 : 0.7), -0.06, 0, h, h + 0.65, '#a59676');
  const jih = (a, b, u, w) => { const x = { ...o, pocet: 1, pozice: [u], sirka: w }; K.okna(G, a, b, { ...x, rady: [R[0]], oblouk: 'pul' }); K.okna(G, a, b, { ...x, rady: R.slice(1) }); };
  jih([L, 0], C, Math.hypot(C[0] - L, C[1]) / 2, 1.1); jih(C, Q[2], 1.35, 0.85);
  K.pasy(G, [0, 0], [L, 0], H - 4, H - 0.9, 0.55, '#c4b592'); K.pasy(G, [L, 0], C, H - 4, H - 0.9, 0.55, '#c4b592');
  // ===== vikýře vlevo
  vikyr(1.6, 2.5, H, V, 2.9, 1.9, STR, { n: 2, sirka: 0.65, roztec: 0.95, h1: 2.3 });
  K.box(G, 0.2, 3.0, -0.12, 0.1, H + 2.75, H + 2.95, BILA);
  K.box(G, 4.3, 7.3, 0.05, tr(2.3, V) + 0.4, H, H + 2.3, ZED);
  for (const u of [5.05, 6.55]) K.sedlo(G, u - 0.75, u + 0.75, 0.05, tr(3.6, V), H + 2.3, 1.3, STR, { osa: 't', presah: 0.1, stit: ZED, tasky: false });
  K.okna(G, [0, 0.05], [L, 0.05], { ...o, sirka: 0.85, pozice: [5.1, 6.5], pocet: 2, rady: [[H + 0.45, H + 1.95]], ramS: 0.1 });
  // ===== nárožní věžička (osmiúhelník: strany a, zkosení c)
  {
    const c = C[0] - L, a = 2.9, c2 = C[1], s0 = L - a;
    const T = [[s0, 0], [L, 0], [L + c, c2], [L + c, c2 + a], [L, 2 * c2 + a], [s0, 2 * c2 + a], [s0 - c, c2 + a], [s0 - c, c2]];
    const S = [s0 + a / 2, c2 + a / 2], h0 = H, h1 = H + 3.3, zm = (k, h) => T.map((q) => [...lerp(S, q, k), h]);
    K.hranol(G, T, h0, h1, ZED, { vicko: STR }); K.rimsa(G, T, h1 - 0.3, 0.3, 0.28, '#a99a7a'); K.rimsa(G, T, h0 + 0.1, 0.2, 0.12, BILA);
    const kr = [zm(1.06, h1), zm(0.68, h1 + 1.9), zm(0.46, h1 + 3.9), zm(0.46, h1 + 4.6)], aw = [0, 0, 0, 0];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const n = (i + 1) % 8; K.quad('R', G, kr[j][i], kr[j][n], kr[j + 1][n], kr[j + 1][i], j === 2 ? '#5d6774' : STR, aw); }
    K.deska(G, kr[3].map((q) => [q[0], q[1]]), h1 + 4.6, '#66717e'); K.rimsa(G, zm(0.46, 0).map((q) => [q[0], q[1]]), h1 + 4.45, 0.18, 0.12, HR_);
    for (let i = 0; i < 8; i++) {
      const A = T[i], B = T[(i + 1) % 8], l = Math.hypot(B[0] - A[0], B[1] - A[1]), m = lerp(A, B, 0.5), v = 1.9;
      K.profil(G, A, B, [[0.15, h1], [l - 0.15, h1], [l / 2, h1 + v]], 0.15, '#b7a27c', { od: 0.05 });
      const pt = (q, h, k) => { const n = [(B[1] - A[1]) / l, -(B[0] - A[0]) / l]; return [q[0] + n[0] * k, q[1] + n[1] * k, h]; }, hl = [...lerp(m, S, 0.42), h1 + v + 0.05];
      K.quad('R', G, pt(A, h1, 0.3), pt(m, h1 + v + 0.12, 0.3), hl, [...lerp(A, S, 0.1), h1 + 0.1], HR_, aw); K.quad('R', G, pt(m, h1 + v + 0.12, 0.3), pt(B, h1, 0.3), [...lerp(B, S, 0.1), h1 + 0.1], hl, HR_, aw);
      if (i !== 5 && i !== 4) K.okna(G, A, B, { ...o, sirka: l > 2.5 ? 1.05 : 0.85, pocet: 1, pozice: [l / 2], rady: [[h0 + 0.75, h0 + 2.5]] });
    }
  }
  komin(L - 0.6, 7.6, H + V + 1.2, 0.8, 1.3, '#a08c70'); komin(1.0, 6.4, H + V + 0.9, 0.7, 1.4, '#7d4a38'); komin(5.5, 7.4, H + V + 1.0);
  dvur(4, R);
}
