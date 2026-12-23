// Zámecký vrch 2085: novostavba na zatáčce ulice, za sebou stupňovitě: v parteru zaoblený obchodní pavilon s terasou (balustráda
// se sloupky a koulemi), nad ním u č. p. 2106 krémové historizující křídlo s tmavou mansardou a pěti vikýři a na východním nároží
// bledě zelená část s balkony a dvěma obloukovými vikýři. Uprostřed plochá šedá střecha, k jihozápadu křídlo s tmavou valbou.
// Podle fotek z Commons (zamecky-vrch 099: obě části i pavilon od SZ, 096/098: pavilon zblízka, 162) a ortofota (střechy).
// Laser DMP 1G (sken před dostavbou) zachytil jen terasu pavilonu (408,5 m n. m.); údaj 33 m z dat mapy neplatí. Okap ~423,5
// odvozen z fotky 099 podle sousedního č. p. 2106. Strany do dvora a do svahu jsou odhad.
export default function (M, K) {
  const DL = 4.2;
  // ---------- pomůcky: světové souřadnice, výšky v m n. m. − 390 (laser) posunuté o DL na zjednodušený terén mapy ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, S = K.svet;
  const w = ([x, y]) => [x - OX, y - OY], e = (v) => v - 2.6 + DL - M.g;
  const D = Math.min(K.dno, ...M.budovy[0].p.map(([x, y]) => K.vyska(x, y) - M.g - 0.8));
  const mid = (A, B, k = 0.5) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const seg = (A, B) => { const a = w(A), b = w(B), L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { L, G: S.sub(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])) }; };
  // hranol z obrysu [x, y] (proti směru hodin), h0 = null = pod terén
  const hr = (P, h0, h1, col, o = {}) => K.hranol(S, P.map(w), h0 === null ? D : e(h0), e(h1), col, { vicko: false, ...o });
  // střešní plocha z bodů [x, y, výška], normála vždy nahoru
  const pl = (Q, col, tas = true) => {
    const q = Q.map(([x, y, h]) => [...w([x, y]), e(h)]), top = Math.max(...q.map((p) => p[2])), low = Math.min(...q.map((p) => p[2]));
    const aw = tas ? [1, S.P(0, 0, top)[1], S.P(0, 0, low)[1], 0] : [0, 0, 0, 0];
    for (let i = 1; i + 1 < q.length; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], n = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(n) > 1e-6) K.tri('R', S, a, n > 0 ? b : c, n > 0 ? c : b, col, aw);
    }
  };
  // svislá stěna mezi A a B pod lomenou horní hranou: prof = [[u, výška], …], spodek h0
  const st = (A, B, h0, prof, col, tl = 0.02, od = 0) => { const { L, G } = seg(A, B); K.profil(G, [0, 0], [L, 0], [[0, e(h0)], [L, e(h0)], ...prof.slice().reverse().map(([u, h]) => [u, e(h)])], tl, col, { od }); };
  // kvádr na stěně A -> B: u0..u1 podél, od −ven do +dovnitř
  const bx = (A, B, u0, u1, ven, dov, h0, h1, col, o) => { const { G } = seg(A, B); K.box(G, u0, u1, -ven, dov, e(h0), e(h1), col, o); };
  const pas = (A, B, h, v, p, col) => bx(A, B, -p * 0.5, seg(A, B).L + p * 0.5, p, 0.02, h, h + v, col);
  // okna: osy = pole vzdáleností od A nebo počet; řady pod terénem se vynechají
  const ok = (A, B, osy, sirka, rady, o = {}) => {
    const { L, G } = seg(A, B), U = Array.isArray(osy) ? osy : Array.from({ length: osy }, (_, i) => L * (i + 0.5) / osy);
    for (const u of U) for (const [h0, h1] of rady) {
      if (e(h0) < K.vyskaF(G, u, -0.6) + 0.35 && !o.vzdy) continue;
      K.okna(G, [0, 0], [L, 0], { pozice: [u], pocet: 1, sirka, rady: [[e(h0), e(h1)]], sklo: '#3b4552', ramS: 0.13, parapet: false, sviti: 0.3, ...o });
    }
  };
  const balkon = (A, B, u0, u1, h, hl, col, zab, plne = false) => {
    bx(A, B, u0, u1, hl, 0, h - 0.2, h, col);
    if (plne) { bx(A, B, u0, u1, hl, 0, h - 0.2, h + 1.0, zab, { top: K.sv(zab, 0.8) }); return; }
    bx(A, B, u0, u1, hl, -hl + 0.06, h, h + 0.95, zab); bx(A, B, u0, u0 + 0.06, hl, 0, h, h + 0.95, zab); bx(A, B, u1 - 0.06, u1, hl, 0, h, h + 0.95, zab);
  };
  // sedlový vikýř nad stěnou A -> B: střed u, šířka b, líc dt za stěnou, hloubka hl, spodek h, výška čela v
  const vik = (A, B, u, b, dt, hl, h, v, zed, str, o = {}) => {
    const { G } = seg(A, B), sv = o.sv ?? b * 0.42;
    K.box(G, u - b / 2, u + b / 2, dt, dt + hl, e(h), e(h + v), zed);
    if (o.okno !== 0) K.okna(G, [u - b / 2, dt], [u + b / 2, dt], { pocet: o.pocet || 1, okraj: 0.25, sirka: o.okno || b * 0.5, rady: [[e(h + 0.35), e(h + v - 0.2)]], sklo: '#3b4552', ram: o.ram || '#eeeae0', ramS: 0.1, parapet: false });
    K.sedlo(G, u - b / 2, u + b / 2, dt, dt + hl, e(h + v), sv, str, { osa: 't', presah: 0.18, stit: zed });
  };
  // nízký válcový obrys (oblouk) nad stěnou: valená střecha s čelem
  const oblouk = (L, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [L / 2 + Math.cos(a) * L / 2, h + Math.sin(a) * v]; });
  const valec = (A, B, u0, b, dt, hl, h, v, zed, str) => {
    const { G } = seg(A, B), pr = oblouk(b, h, v).map(([u, z]) => [u + u0, z]);
    for (let i = 0; i + 1 < pr.length; i++) {
      const [a, z0] = pr[i], [c, z1] = pr[i + 1];
      K.quad('R', G, [a, dt - 0.15, e(z0)], [c, dt - 0.15, e(z1)], [c, dt + hl, e(z1)], [a, dt + hl, e(z0)], str);
    }
    K.profil(G, [0, dt], [1, dt], [[u0, e(h) - 0.05], [u0 + b, e(h) - 0.05], ...pr.slice().reverse().map(([u, z]) => [u, e(z)])], 0.05, zed);
  };
  const deska = (P, h, col, B = 'R') => K.deska(S, P.map(w), e(h), col, { buf: B });
  // mansarda / šikmý kraj nad obrysem: od h0 k h1 s ustoupením d, nahoře plochá deska
  const kraj = (P, h0, h1, d, col, vrch) => {
    const Q = K.odsad(P, -d), C = K.ccw(P);
    C.forEach((a, i) => { const j = (i + 1) % C.length; const n = [[...a, h0], [...C[j], h0], [...Q[j], h1], [...Q[i], h1]]; pl(n, col); });
    deska(Q, h1, vrch); return Q;
  };
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const P = K.zjednodus(M.data.budovy[0].ring.map((p) => p.slice()), 0.12);
  const KREM = '#e3d6b2', ZEL = '#cdd3ac', PAV = '#c39f8c', PAVT = '#6d5248', BILA = '#f0ebdc', TMAVA = '#514c4b', PLOCHA = '#96928c', RAM = '#f1ede4', ZAB = '#565a5e', KOV = '#4d5357', SOKL = '#93867b';
  const HT = 18.5, HE = 33.4, HV = 36.9;
  // parter a pavilon
  hr(P, null, HT, PAV); deska(P, HT, '#a39d94', 'X');
  const C = K.ccw(P);
  C.forEach((a, i) => {
    const b = C[(i + 1) % C.length], L = seg(a, b).L, m = mid(a, b); if (L < 0.4 || m[1] < 1130.5 || m[0] < 1393.2) return;
    pas(a, b, HT - 0.35, 0.35, 0.25, BILA); bx(a, b, 0, L, 0.05, 0.03, HT + 0.85, HT + 0.97, ZAB);
    const { G } = seg(a, b); for (let u = 0.2; u < L; u += 0.42) K.box(G, u - 0.03, u + 0.03, -0.02, 0.04, e(HT), e(HT + 0.9), ZAB);
    if (L > 1.5) { K.box(G, -0.2, 0.2, -0.15, 0.25, e(HT), e(HT + 1.15), BILA); K.koule(G, 0, 0.05, e(HT + 1.15), 0.2, '#f4f2ea'); }
    ok(a, b, Math.max(1, Math.round(L / 2.3)), Math.min(1.7, L * 0.62), [[14.7, 17.2]], { ram: PAVT, sklo: '#2c343e', vzdy: 1, sviti: 0.8 });
  });
  // krémové křídlo K, zelené nároží N, střed a jihozápadní křídlo V
  const F0 = [1392.0, 1145.05], F1 = [1400.3, 1139.4], KR = [F1, F0, [1386.6, 1137.05], [1395.6, 1131.6]];
  const NA = [[1403.7, 1139.9], F1, [1395.6, 1131.6], [1397.0, 1127.3], [1400.28, 1125.09], [1404.21, 1126.14], [1408.14, 1127.99], [1406.65, 1130.66], [1409.0, 1132.2], [1408.9, 1134.2], [1405.9, 1138.2]];
  const VA = [[1395.6, 1131.6], [1386.6, 1137.05], [1388.46, 1135.92], [1385.37, 1131.16], [1392.47, 1126.54], [1394.15, 1129.12], [1397.0, 1127.3]];
  hr(KR, HT, HE, KREM); hr(NA, HT, HE, ZEL); hr([VA[0], VA[2], VA[3], VA[4], VA[6]], HT, 32.6, KREM);
  // střecha krémového křídla: mansarda do ulice, vzadu plochá
  const q = (p, h) => [...p, h], M0 = mid(F0, KR[2], 0.5), M1 = mid(F1, KR[3], 0.5), ov = [0.2, 0.3];
  pl([q([F0[0] + ov[0], F0[1] + ov[1]], HE - 0.15), q([F1[0] + ov[0], F1[1] + ov[1]], HE - 0.15), q(M1, HV), q(M0, HV)], TMAVA);
  pl([q(M0, HV), q(M1, HV), q(KR[3], HV - 0.2), q(KR[2], HV - 0.2)], PLOCHA, false);
  { const Lb = seg(F0, KR[2]).L; st(F0, KR[2], HE - 0.1, [[0, HE], [Lb * 0.5, HV - 0.1], [Lb, HV - 0.3]], KREM); }
  hr([KR[2], KR[3], mid(KR[3], M1, 0.03), mid(KR[2], M0, 0.03)], HE - 1, HV - 0.2, KREM);
  // střecha nároží: strmý kraj a plochá deska
  const NT = kraj(NA, HE, HV - 0.1, 1.15, TMAVA, PLOCHA);
  // jihozápadní křídlo: valba z tmavé krytiny
  { const a = [1386.0, 1137.1], b = [1384.9, 1131.1], c = [1392.55, 1126.0], d = [1397.2, 1127.0], f = [1395.8, 1132.0], g = [1390.8, 1135.0], h0 = 32.5, r0 = [1389.2, 1132.9, 36.6], r1 = [1394.6, 1129.8, 36.6];
    pl([q(a, h0), q(b, h0), r0], TMAVA); pl([q(b, h0), q(c, h0), r1, r0], TMAVA); pl([q(c, h0), q(d, h0), r1], TMAVA); pl([q(d, h0), q(f, 36.6), r1], TMAVA); pl([q(a, h0), r0, r1, q(f, 36.6), q(g, 36.0)], TMAVA); }
  // průčelí krémového křídla (F1 -> F0, vnějšek k ulici)
  const Lk = seg(F1, F0).L, U5 = [1, 3, 5, 7, 9].map((k) => Lk * k / 10), R = [[19.0, 21.4], [22.7, 24.6], [26.1, 28.0], [29.4, 31.3]], O = { ram: BILA, pricle: RAM };
  ok(F1, F0, U5, 1.05, R, O);
  for (const h of [21.9, 25.3, 28.7]) { pas(F1, F0, h, 0.3, 0.18, BILA); for (const u of U5) bx(F1, F0, u - 0.7, u + 0.7, 0.2, 0, h - 0.4, h - 0.22, BILA); }
  pas(F1, F0, HE - 0.7, 0.7, 0.45, BILA);
  for (const u of U5) vik(F1, F0, u, 1.4, 0.35, 3.0, HE, 1.75, KREM, '#74777b', { okno: 0.75, sv: 0.6 });
  // zelené nároží: balkony, okna, dva obloukové vikýře
  const hran = NA.map((a, i) => [a, NA[(i + 1) % NA.length]]);
  for (const i of [7, 8, 9, 10, 0]) { const [a, b] = hran[i], L = seg(a, b).L; pas(a, b, HE - 0.5, 0.5, 0.4, BILA); for (const h of [21.9, 28.7]) pas(a, b, h, 0.18, 0.1, BILA); ok(a, b, Math.max(1, Math.round(L / 2.4)), 1.1, R, O); }
  for (const [h0] of R.slice(1)) balkon(NA[9], NA[10], 1.2, 3.8, h0 - 0.1, 1.0, BILA, ZAB);
  valec(NA[9], NA[10], 1.0, 3.0, 0.1, 3.0, HE + 1.6, 1.4, ZEL, KOV); { const { G } = seg(NA[9], NA[10]); K.box(G, 1.05, 3.95, 0.1, 2.6, e(HE), e(HE + 1.6), ZEL); K.okna(G, [1, 0.08], [4, 0.08], { pocet: 1, sirka: 1.5, rady: [[e(HE + 0.5), e(HE + 1.7)]], oblouk: 'pul', sklo: '#3b4552', ram: RAM, ramS: 0.12, parapet: false }); }
  valec(NA[6], NA[7], 0.2, 2.5, 0.1, 2.6, HE + 1.6, 1.1, ZEL, KOV); { const { G } = seg(NA[6], NA[7]); K.box(G, 0.25, 2.65, 0.1, 2.4, e(HE), e(HE + 1.6), ZEL); K.okna(G, [0.2, 0.08], [2.7, 0.08], { pocet: 1, sirka: 1.2, rady: [[e(HE + 0.4), e(HE + 1.6)]], oblouk: 'pul', sklo: '#3b4552', ram: RAM, ramS: 0.12, parapet: false }); }
  // jihozápadní a západní strany nad svahem (vidět z mapy): okna a krémové balkony
  const RZ = [[23.0, 24.7], [26.0, 27.8], [29.2, 31.2]];
  ok(VA[3], VA[4], [1.6, 4.2, 6.8], 1.25, RZ, O); for (const h of [25.8, 29.0]) balkon(VA[3], VA[4], 0.5, 7.9, h, 1.0, BILA, '#d9d2c0', true);
  ok(VA[2], VA[3], [1.4, 4.0], 1.1, RZ, O); ok(NA[2], NA[3], [2.2], 1.2, RZ, O); ok(NA[3], NA[4], [2.0], 1.5, RZ, O); balkon(NA[3], NA[4], 0.5, 3.5, 29.0, 0.9, BILA, '#d9d2c0', true);
  // světlíky, střešní okna a technika na střeše
  const kv = (x, y, a, b, h0, h1, col, top, r = -0.57) => { const [s, t] = w([x, y]); K.box(S.sub(s, t, r), -a / 2, a / 2, -b / 2, b / 2, e(h0), e(h1), col, { top }); };
  kv(1393.6, 1133.6, 1.7, 1.7, HV - 0.6, HV + 0.5, RAM, '#4c565e'); kv(1406.3, 1134.4, 2.4, 2.4, HV - 0.4, HV + 0.7, '#8b9094', '#5b646a', 0.2);
  for (const [x, y] of [[1399.4, 1130.0], [1402.4, 1133.6], [1403.6, 1130.2], [1390.4, 1138.3], [1399.0, 1134.8]]) kv(x, y, 0.9, 0.7, HV - 0.2, HV + 0.45, '#c9c8c2', '#d9d8d2');
  for (const k of [0.12, 0.31, 0.5, 0.69, 0.88]) { const m = mid(M0, M1, k), n = mid([F0[0], F0[1]], F1, k), a = mid(m, n, 0.1), b = mid(m, n, 0.24), d = [(M1[0] - M0[0]) * 0.03, (M1[1] - M0[1]) * 0.03], z = (t) => HV - (HV - HE) * t + 0.12; pl([[a[0] - d[0], a[1] - d[1], z(0.1)], [a[0] + d[0], a[1] + d[1], z(0.1)], [b[0] + d[0], b[1] + d[1], z(0.24)], [b[0] - d[0], b[1] - d[1], z(0.24)]], '#9fb2b8', false); }
  komin(1396.2, 1133.2, HV - 0.3, HV + 1.7, '#b9b4aa', 0.35);
}
