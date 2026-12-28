// Ondřejská 1129: nárožní dům s kupolovitou věžovou střechou na SZ zkoseném nároží. Krémovookrová fasáda, nahoře oblouková okna a
// vpravo sdružená osa, dva drobné obloukové vikýřky, vpravo štítový vikýř s trojúhelníkem, šedá plechová střecha.
// Podle fotek 127, 129 a hlavně 131 (Commons); dvě spodní patra zakrývá zástavba, jsou odhad podle horních.
export default function (M, K) {
  const CELO = [1456.64, 1357.77, 1460.33, 1345.9], Z0 = 15.2, H = 14.0, V = 4.6;
  const ZED = '#d0bd90', BILA = '#c4b083', STR = '#686d70', SOKL = '#93866c', BAN = '#4d565c', PL = '#8d979c';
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
  const C = naj(([s, t]) => -s * 3 - t), PF = [[0, 0], [L, 0], [L, 3], [1, 3.2], lerp(C, Q[3], 0.12), C];                // C = konec zkosení na severním boku
  K.hranol(G, P, DNO, 1.0, SOKL, { vicko: false }); K.hranol(G, P, 1.0, H, ZED, { vicko: STR });
  K.rimsa(G, PF, 0.95, 0.15, 0.1, BILA); K.rimsa(G, PF, H - 10.3, 0.2, 0.14, BILA); K.rimsa(G, PF, H - 3.95, 0.2, 0.14, BILA); K.rimsa(G, PF, H - 0.9, 0.2, 0.1, BILA); K.rimsa(G, PF, H - 0.4, 0.4, 0.45, '#b3a074', { top: PL });
  strecha(H, V, STR, '#b3a384');
  const R = [[H - 3.3, H - 1.85], [H - 6.7, H - 4.8], [H - 9.9, H - 8.0], [H - 13.0, H - 11.1]], us = [1.3, 3.65, 5.85, 8.05], dv = L - 1.7;
  okna(us, [R[0]], { oblouk: 'pul', sirka: 1.0 }); okna([dv - 0.55, dv + 0.55], [R[0]], { oblouk: 'pul', sirka: 0.75 });
  okna(us, R.slice(1, 3)); okna([dv - 0.55, dv + 0.55], R.slice(1, 3), { sirka: 0.8 });
  okna([1.3, 3.65, 8.05, dv], [R[3]], { oblouk: 'seg' }); K.dvere(G, [0, 0], [L, 0], 5.85, 1.4, 2.6, { h0: 0, oblouk: 'pul', ram: BILA });
  nad(us, H - 4.55); nad([dv], H - 4.55, 2.3); troj(us, H - 7.85); troj([dv], H - 7.85, 2.4, 0.65);
  { const l = Math.hypot(C[0], C[1]), x = { ...o, pocet: 1, pozice: [l / 2], sirka: 0.95 }; K.okna(G, C, [0, 0], { ...x, rady: [R[0]], oblouk: 'pul' }); K.okna(G, C, [0, 0], { ...x, rady: R.slice(1) }); }
  // ===== vikýře: dva obloukové a štítový
  for (const u of [5.85, 8.05]) {
    vikyr(u, 1.25, H, V, 1.75, 0.5, STR, { sirka: 0.6, h0: 0.5, h1: 1.4 });
    K.profil(G, [u - 0.75, 0], [u + 0.75, 0], [[0, H + 1.65], [1.5, H + 1.65], [1.3, H + 2.15], [0.75, H + 2.45], [0.2, H + 2.15]], 0.16, BILA);
    K.box(G, u - 0.85, u + 0.85, -0.1, 0.1, H, H + 0.45, BILA);
  }
  vikyr(dv, 2.6, H, V, 2.4, 1.45, STR, { n: 2, sirka: 0.65, roztec: 0.95, h1: 1.95, presah: 0.25 });
  K.box(G, dv - 1.45, dv + 1.45, -0.14, 0.1, H + 2.25, H + 2.45, BILA);
  // ===== věžička na nároží: osmiúhelník, štítky a zvoncovitá kupole s plochým vrškem a hrotem
  {
    const a = 2.6, c = -C[0], d = C[1], T = [[0, 0], [a, 0], [a + c, d], [a + c, d + a], [a, 2 * d + a], [0, 2 * d + a], [-c, d + a], [-c, d]];
    const S = [a / 2, d + a / 2], h1 = H + 2.9, zm = (k, h) => T.map((q) => [...lerp(S, q, k), h]);
    K.hranol(G, T, H - 0.05, h1, ZED, { vicko: BAN }); K.rimsa(G, T, h1 - 0.3, 0.32, 0.28, '#b3a074', { top: PL }); K.rimsa(G, T, H + 0.1, 0.2, 0.1, BILA);
    const pr = [[1.06, 0], [0.98, 0.9], [0.88, 1.8], [0.72, 2.6], [0.54, 3.15], [0.47, 3.35]].map(([k, h]) => zm(k, h1 + h)), aw = [0, 0, 0, 0];
    for (let j = 0; j + 1 < pr.length; j++) for (let i = 0; i < 8; i++) { const n = (i + 1) % 8; K.quad('R', G, pr[j][i], pr[j][n], pr[j + 1][n], pr[j + 1][i], i % 2 ? K.sv(BAN, 1.06) : BAN, aw); }
    const vr = zm(0.49, 0).map((q) => [q[0], q[1]]); K.deska(G, vr, h1 + 3.43, '#6f7a80'); K.rimsa(G, vr, h1 + 3.25, 0.18, 0.1, PL);
    K.jehlan(G, S[0], S[1], 0.22, 0.05, h1 + 3.4, h1 + 4.9, 6, BAN, { buf: 'X' }); K.koule(G, S[0], S[1], h1 + 3.95, 0.2, BAN);
    for (let i = 0; i < 8; i++) {
      const A = T[i], B = T[(i + 1) % 8], l = Math.hypot(B[0] - A[0], B[1] - A[1]), v = 1.3, w = 0.8, pt = (x, h, k) => [A[0] + (B[0] - A[0]) / l * x + (B[1] - A[1]) / l * k, A[1] + (B[1] - A[1]) / l * x - (B[0] - A[0]) / l * k, h];
      K.profil(G, A, B, [[l / 2 - w, h1], [l / 2 + w, h1], [l / 2, h1 + v]], 0.2, '#b9a67c', { od: 0 });
      const hl = pt(l / 2, h1 + v + 0.1, -0.7);
      K.quad('R', G, pt(l / 2 - w - 0.15, h1, 0.28), pt(l / 2, h1 + v + 0.14, 0.28), hl, pt(l / 2 - w - 0.15, h1, -0.3), PL, aw); K.quad('R', G, pt(l / 2, h1 + v + 0.14, 0.28), pt(l / 2 + w + 0.15, h1, 0.28), pt(l / 2 + w + 0.15, h1, -0.3), hl, PL, aw);
      if (i < 4 || i > 5) K.okna(G, A, B, { ...o, sirka: l > 2.4 ? 1.0 : 0.85, pocet: 1, pozice: [l / 2], rady: [[H + 0.7, H + 2.1]] });
    }
  }
  komin(4.6, 7.2, H + V + 0.8); komin(8.6, 7.4, H + V + 0.9, 1.2); komin(L - 0.7, 6.6, H + V + 1.4, 0.8, 1.2);
  dvur(4, R);
}
