// Za Motelem 2182: rodinný domek kolonie v údolí Teplé, typ A – malý domek 9,2 × 8,6 m, krytý kout pod střechou u štítu (sloupek, balkon v podkroví), hřeben ~9,3 m.
// Tvar střechy, hřeben a okap podle laseru DMP 1G, střešní okna, komín a přístavky podle ortofota; fasáda a okna ve zdech jsou odhad (bez fotky).
// Pomocná funkce (stejná v celé kolonii, soubor funguje sám): rodinný domek se sedlovou střechou v rámci hřebene G
// (u podél hřebene, v napříč, h nad terénem): zdi podle půdorysu až pod šikmou střechu, křídla / zádveří / vikýře se sedlovou
// stříškou kolmou k hřebeni (kolma), střešní okna, komíny, krytá zákoutí se sloupkem, garáže a pultové přístavky na vlastním terénu.
function domek(M, K, o) {
  const G0 = K.ramec(M.ram.x, M.ram.y, M.g, o.a), DNO0 = K.dno;
  const vz = []; for (let i = 0; i < 16; i++) { const a = i / 8 * Math.PI, r = i % 2 ? 13 : 8; vz.push(K.vyskaF(G0, Math.cos(a) * r, Math.sin(a) * r)); }
  vz.sort((p, q) => p - q); const zs = (vz[7] + vz[8]) / 2;                      // terén kolem domu (medián, stejně jako u laseru)
  const G = G0.sub(0, 0, 0, zs), DNO = Math.min(DNO0, vz[0]) - zs - 0.3;
  const { H, sl, v0, U, V, zdi: P } = o, z = (v) => H - sl * Math.abs(v - v0);
  const ST = o.strecha, ZED = o.zed, SOKL = '#8f8a82', LEM = o.lem, SKLO = '#3f4c5a', RAM = o.ramy;
  // trojúhelník střechy vždy lícem nahoru
  const up = (F, a, b, c, col, aw) => { const n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (n < 0) [b, c] = [c, b]; K.tri('R', F, a, b, c, col, aw); };
  const plocha = (F, Q, col, zt, zb, tasky = true) => { const aw = tasky ? [1, F.P(0, 0, zt)[1], F.P(0, 0, zb)[1], 0] : [0, 0, 0, 0]; for (let i = 1; i + 1 < Q.length; i++) up(F, Q[0], Q[i], Q[i + 1], col, aw); };
  const lem = (F, A, B, t = 0.2) => { if ((B[1] - A[1]) * (A[0] + B[0]) - (B[0] - A[0]) * (A[1] + B[1]) < 0) [A, B] = [B, A]; K.quad('X', F, [A[0], A[1], A[2] - t], [B[0], B[1], B[2] - t], B, A, LEM); };   // hrana střechy (závětrná lišta, okap)
  const okna = (F, A, B, poz, w, r, q = {}) => K.okna(F, A, B, { pozice: poz, pocet: poz.length, sirka: w, rady: r, sklo: SKLO, ram: RAM, ramS: 0.12, parapet: false, ...q });
  // sedlová stříška s0..s1 × t0..t1, hřeben podél s
  const sedlo = (F, s0, s1, t0, t1, h, k, col) => {
    const tm = (t0 + t1) / 2, e = h - k * (t1 - t0) / 2;
    for (const t of [t0, t1]) { plocha(F, [[s0, t, e], [s1, t, e], [s1, tm, h], [s0, tm, h]], col, h, e); lem(F, [s0, t, e], [s1, t, e]); for (const s of [s0, s1]) lem(F, [s, t, e], [s, tm, h]); }
  };
  // zdi pod střechou: horní hrana kopíruje šikminu
  const stena = (A, B, zf, lom, h0 = DNO) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), Q = [A];
    for (const k of lom) if (k > 0.01 && k < 0.99) Q.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]);
    Q.push(B); if (L < 0.05) return;
    for (let i = 0; i + 1 < Q.length; i++) { const a = Q[i], b = Q[i + 1]; K.quad('X', G, [...a, h0], [...b, h0], [...b, zf(b) - 0.12], [...a, zf(a) - 0.12], ZED); }
  };
  const zh = (p) => z(p[1]);
  for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length]; stena(A, B, zh, [(v0 - A[1]) / ((B[1] - A[1]) || 1e9)]); }
  K.hranol(G, K.odsad(P, 0.04), DNO, 0.35, SOKL, { vicko: false });
  sedlo(G, U[0], U[1], V[0], V[1], H, sl, ST);
  // okna: štíty (přízemí + podkroví), podélné stěny (přízemí)
  for (const [s, A, B] of o.okna) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    if (s === 'stit') {
      okna(G, A, B, L > 7 ? [L * 0.24, L * 0.76] : [L * 0.5], 1.5, [[0.95, 2.35]]);
      const m = Math.abs(v0 - A[1]), n = Math.min(m, L - m) > 2 ? [m - 1.25, m + 1.25] : [L > 3.5 ? (m < L / 2 ? 1.2 : L - 1.2) : L / 2];
      okna(G, A, B, n, 1.05, [[3.75, 5.15]]);
    } else okna(G, A, B, L > 6 ? [L * 0.2, L * 0.5, L * 0.8] : L > 3 ? [L * 0.28, L * 0.72] : [L / 2], 1.25, [[0.95, 2.3]]);
  }
  // kolmé křídlo, zádveří nebo vikýř: osa u, půlšířka zdi w a střechy r, hřeben h, sklon k, čelo v = c (zeď) a s (střecha), od = spodek zdi
  for (const q of o.kolma || []) {
    const sd = q.s > v0 ? 1 : -1, e = q.h - q.k * q.r, vr = v0 + sd * (H - q.h) / sl, ve = v0 + sd * (H - e) / sl, h0 = q.od ?? DNO, u0 = q.u - (q.wl ?? q.w), u1 = q.u + q.w;
    const zk = (p) => q.h - q.k * Math.abs(p[0] - q.u), vn = q.z ?? (q.od ? v0 + sd * (H - e) / sl * 0.8 : o.lice[sd > 0 ? 1 : 0]);
    const C = sd > 0 ? [[u1, vn], [u1, q.c], [u0, q.c], [u0, vn]] : [[u0, vn], [u0, q.c], [u1, q.c], [u1, vn]];
    stena(C[0], C[1], zk, [], h0); stena(C[1], C[2], zk, [(q.u - C[1][0]) / (C[2][0] - C[1][0])], h0); stena(C[2], C[3], zk, [], h0);
    if (!q.od) K.box(G, Math.min(u0, u1) - 0.04, Math.max(u0, u1) + 0.04, Math.min(vn, q.c + sd * 0.04), Math.max(vn, q.c + sd * 0.04), DNO, 0.35, SOKL);
    for (const g of [-1, 1]) {
      plocha(G, [[q.u, q.s, q.h], [q.u + g * q.r, q.s, e], [q.u + g * q.r, ve, e], [q.u, vr, q.h]], ST, q.h, e);
      lem(G, [q.u + g * q.r, q.s, e], [q.u, q.s, q.h]); lem(G, [q.u + g * q.r, q.s, e], [q.u + g * q.r, ve, e]);
    }
    const L = Math.abs(u1 - u0), m = Math.abs(q.u - C[1][0]);
    if (q.typ === 'vikyr') okna(G, C[1], C[2], [L / 2], 0.95, [[e - 0.55, e + 0.55]]);
    else if (q.typ === 'kridlo') { okna(G, C[1], C[2], [L * 0.27, L * 0.73], 1.6, [[0.6, 2.4]]); okna(G, C[1], C[2], [m - 1.1, m + 1.1], 1.0, [[3.7, 5.1]]); okna(G, C[0], C[1], [2], 1.2, [[0.95, 2.3]]); okna(G, C[2], C[3], [1.7], 1.2, [[0.95, 2.3]]); }
    else {
      K.dvere(G, C[1], C[2], L * (q.dv ?? 0.5), 1.1, 2.15, { barva: o.dvere, ram: RAM, ramS: 0.12 });
      if (q.h > 5.2) okna(G, C[1], C[2], [m], 0.95, [[3.2, 4.3]]);
      if (L > 3.5) okna(G, C[1], C[2], [L * 0.86], 0.6, [[1.1, 2.1]]);
    }
    if (q.striska) {                                                             // nízká tašková stříška nad vchodem
      const a = q.c, b = q.c + sd * q.striska, S = [[q.u - q.r, a, 3.0], [q.u + q.r, a, 3.0], [q.u + q.r, b, 2.45], [q.u - q.r, b, 2.45]];
      plocha(G, S, ST, 3.0, 2.45); lem(G, S[3], S[2], 0.15);
      for (const g of [-1, 1]) K.box(G, q.u + g * (q.r - 0.2) - 0.08, q.u + g * (q.r - 0.2) + 0.08, b - sd * 0.15 - 0.08, b - sd * 0.15 + 0.08, DNO, 2.45, LEM);
    }
  }
  // vchod se samostatným nízkým přístavkem u štítu (hřeben podél hlavního hřebene)
  for (const q of o.vchod || []) {
    const tm = (q.t0 + q.t1) / 2, e = q.h - 0.8 * (q.t1 - q.t0 + 0.7) / 2;
    K.box(G, q.s0, q.s1, q.t0, q.t1, DNO, e, ZED); sedlo(G, q.s0 - 0.6, q.s1, q.t0 - 0.35, q.t1 + 0.35, q.h, 0.8, ST);
    K.tri('X', G, [q.s0, q.t1, e], [q.s0, q.t0, e], [q.s0, tm, q.h - 0.12], ZED);
    K.dvere(G, [q.s0, q.t1], [q.s0, q.t0], (q.t1 - q.t0) / 2, 1.2, 2.15, { barva: o.dvere, ram: RAM, ramS: 0.12 });
  }
  if (o.dvereNa) K.dvere(G, ...o.dvereNa, 1.1, 2.15, { barva: o.dvere, ram: RAM, ramS: 0.12 });
  // kryté zákoutí pod střechou: podlaha, sloupky a balkon s dřevěným zábradlím v podkroví
  for (const q of o.kryte || []) {
    const [u0, u1, a, b] = q.r;
    K.box(G, u0, u1, a, b, DNO, 0.12, '#a39c90');
    for (const [u, v] of q.sloupky) K.box(G, u - 0.09, u + 0.09, v - 0.09, v + 0.09, 0.1, (q.zs ?? z(v)) - 0.1, LEM);
    if (q.balkon) { K.box(G, u0, u1, a, b, 2.65, 2.85, LEM); const u = q.balkon < 0 ? u0 : u1 - 0.08; K.box(G, u, u + 0.08, a, b, 2.85, 3.7, o.drevo); }
  }
  // střešní okna (u, v = střed) a komíny
  for (const [u, v] of o.stresni) {
    const sd = v > v0 ? 1 : -1, k = (d, s, n) => [u + d * sd, v + sd * s, z(v + sd * s) + n], w = 0.42, d = 0.5;
    K.quad('X', G, k(-w - 0.1, -d - 0.1, 0.07), k(w + 0.1, -d - 0.1, 0.07), k(w + 0.1, d + 0.1, 0.07), k(-w - 0.1, d + 0.1, 0.07), '#6d6a66');
    K.quad('X', G, k(-w, -d, 0.1), k(w, -d, 0.1), k(w, d, 0.1), k(-w, d, 0.1), '#8fa3b3', [0, 1, 0, 0]);
  }
  for (const [u, v, bila] of o.kominy) { const c = bila ? '#ded9cf' : '#94533f'; K.box(G, u - 0.3, u + 0.3, v - 0.3, v + 0.3, z(v) - 0.5, H + 0.75, c); K.box(G, u - 0.37, u + 0.37, v - 0.37, v + 0.37, H + 0.75, H + 0.87, '#77736c'); }
  // garáže a kůlny: střed (u, v), natočení a, půldélka l, půlšířka w, hřeben h nad vlastním terénem; vrata na konci e
  for (const q of o.garaze || []) {
    const t = [[-q.l, -q.w], [q.l, -q.w], [q.l, q.w], [-q.l, q.w]], F0 = G0.sub(q.u, q.v, q.a), tz = t.map(([s, r]) => K.vyskaF(F0, s, r)), zt = (tz[0] + tz[1] + tz[2] + tz[3]) / 4;
    const F = G0.sub(q.u, q.v, q.a, zt), D = Math.min(...tz) - zt - 0.6, l = q.l - 0.25, w = q.w - 0.25, e = q.h - 0.54 * w - 0.12, Z = q.zed || ZED;
    K.box(F, -l, l, -w, w, D, e, Z); sedlo(F, -q.l, q.l, -q.w, q.w, q.h, 0.54, ST);
    for (const g of [-1, 1]) K.tri('X', F, [g * l, -g * w, e], [g * l, g * w, e], [g * l, 0, q.h - 0.12], q.e === g ? o.drevo : Z);
    const c = q.e > 0 ? [[l, -w], [l, w]] : [[-l, w], [-l, -w]];
    if (q.e) K.dvere(F, ...c, w, 2.6, 2.15, { barva: o.vrata, ram: null });
  }
  // pultové přístavky (přístřešky, zimní zahrady, zastřešené terasy): r = [u0, u1, v0, v1], h = výšky střechy v rozích
  // [u0v0, u1v0, u1v1, u0v1]; zed = barva stěn (bez ní jen sloupky), sklo = prosklené stěny
  for (const q of o.pulty || []) {
    const [u0, u1, a, b] = q.r, R = [[u0, a], [u1, a], [u1, b], [u0, b]], T = R.map((p, i) => [...p, q.h[i]]);
    plocha(G, T, q.barva, Math.max(...q.h), Math.min(...q.h), !q.hladka);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4; lem(G, T[i], T[j], 0.16);
      if (q.zed) K.quad('X', G, [...R[i], DNO], [...R[j], DNO], [...R[j], q.h[j] - 0.1], [...R[i], q.h[i] - 0.1], q.zed);
      else K.box(G, R[i][0] - 0.07, R[i][0] + 0.07, R[i][1] - 0.07, R[i][1] + 0.07, DNO, q.h[i] - 0.1, o.drevo);
    }
    if (q.zeb) for (let i = 1; i < q.zeb; i++) { const k = i / q.zeb, u = u0 + (u1 - u0) * k; K.tram(G, [u, a, q.h[0] + (q.h[1] - q.h[0]) * k + 0.05], [u, b, q.h[3] + (q.h[2] - q.h[3]) * k + 0.05], 0.1, 0.08, '#e9e6de'); }
  }
}
export default function (M, K) {
  domek(M, K, {
    a: 0.64,
    H: 9.155,
    sl: 0.98,
    v0: 0.02,
    U: [-4.953, 4.982],
    V: [-5.38, 5.42],
    lice: [-4.579, 4.585],
    zdi: [[-4.253, 0.199], [-4.232, -4.579], [4.282, -4.547], [4.224, 4.585], [-3.032, 4.552], [-2.984, 0.128]],
    strecha: '#a65239',
    zed: '#dddbd4',
    lem: '#7c573b',
    ramy: '#f1eee6',
    dvere: '#6e4a30',
    vrata: '#7b5a41',
    drevo: '#694a35',
    okna: [['stit', [-4.253, 0.199], [-4.232, -4.579]], ['bok', [-4.232, -4.579], [4.282, -4.547]], ['stit', [4.282, -4.547], [4.224, 4.585]], ['bok', [-0.286, 4.585], [-3.032, 4.552]], ['stit', [-3.032, 4.552], [-2.984, 0.128]]],
    kryte: [{ r: [-4.253, -2.984, 0.128, 4.585], sloupky: [[-4.133, 4.465]], balkon: -1 }],
    stresni: [[-0.6, -4.3], [2.1, -4.3]],
    kominy: [[-1.3, -1, 0]],
    garaze: [{ u: 6.4, v: 6.9, a: 1.571, l: 3, w: 2.1, h: 3.9, e: 1 }],
    pulty: [{ r: [-7.4, -4.4, 0.5, 4.4], h: [2.4, 3, 3, 2.4], barva: '#7d6f68', hladka: true, zeb: 5, zed: '#aebbc2' }],
    dvereNa: [[4.282, 4.585], [-4.253, 4.585], 2.987],
  });
}
