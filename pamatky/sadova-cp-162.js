// Sadová 162, prostřední díl bloku 830 + 162 + 376, průčelí do náměstíčka. Stejný styl i výška jako 830: krémová fasáda, žlutavý
// bosovaný parter, 3 patra, nízké ustoupené podkrovní patro, červená plechová střecha plynule navazující na 830; JV štít přečnívá
// nad 376 krémovou zdí s červeným lemem, do dvora křídlo s vlastní střechou. Podle fotek 041 a 016, ortofota a laseru.
export default function (M, K) {
  // ---------- souřadnice a rámec: h = absolutní výška mapy (rámec má z = 0), s podél průčelí A -> B (vnějšek vpravo), t dovnitř ----------
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ramec = (a, b) => K.ramec(a[0] - OX, a[1] - OY, 0, Math.atan2(b[1] - a[1], b[0] - a[0]));
  const DNO = M.b - 1.5, SKLO = '#3b4552', SKLO2 = '#2c343e', BILA = '#f1ece1', ZAB = '#3a3d40', CIHLA = '#9a5a44';
  const delka = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  const naHrane = (G, A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));
  // výška profilu střechy [[t, h], …] v místě t
  const hp = (pr, t) => { if (t <= pr[0][0]) return pr[0][1]; for (let i = 0; i + 1 < pr.length; i++) if (t <= pr[i + 1][0]) { const [a, x] = pr[i], [b, y] = pr[i + 1]; return x + (y - x) * (t - a) / (b - a || 1); } return pr[pr.length - 1][1]; };
  // střecha nad libovolným půdorysem podle profilu napříč domem (pásy mezi lomy, barvy po pásech)
  const strecha = (G, P, pr, col, tasky = false) => {
    const T = [...new Set([...P.map((p) => p[1]), ...pr.map((p) => p[0])].map((x) => +x.toFixed(3)))].sort((a, b) => a - b);
    const top = Math.max(...pr.map((p) => p[1])), low = Math.min(...pr.map((p) => p[1]));
    for (let k = 0; k + 1 < T.length; k++) {
      const a = T[k], b = T[k + 1], m = (a + b) / 2, X = []; if (b - a < 0.005) continue;
      for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[1] - m) * (q[1] - m) < 0) { const f = (t) => p[0] + (q[0] - p[0]) * (t - p[1]) / (q[1] - p[1]); X.push([f(m), f(a), f(b)]); } }
      X.sort((x, y) => x[0] - y[0]);
      let c = 0; while (c + 2 < pr.length && m > pr[c + 1][0]) c++;
      const C = Array.isArray(col) ? col[Math.min(c, col.length - 1)] : col, ha = hp(pr, a), hb = hp(pr, b);
      for (let j = 0; j + 1 < X.length; j += 2) K.quad('R', G, [X[j][1], a, ha], [X[j + 1][1], a, ha], [X[j + 1][2], b, hb], [X[j][2], b, hb], C, tasky ? [1, G.P(0, 0, top)[1], G.P(0, 0, low)[1], 0] : undefined);
    }
  };
  // obvodové zdi od h0 až pod profil střechy (štíty vyjdou samy), barva podle hrany
  const zdi = (G, P, h0, hf, lomy, col) => {
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length], L = delka(A, B); if (L < 0.02) continue;
      const n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L], C = typeof col === 'function' ? col(n, A, B) : col, U = [0, 1];
      for (const t of lomy) { const u = (t - A[1]) / (B[1] - A[1] || 1e-9); if (u > 0.001 && u < 0.999) U.push(u); }
      U.sort((a, b) => a - b);
      for (let k = 0; k + 1 < U.length; k++) { const p = [A[0] + (B[0] - A[0]) * U[k], A[1] + (B[1] - A[1]) * U[k]], q = [A[0] + (B[0] - A[0]) * U[k + 1], A[1] + (B[1] - A[1]) * U[k + 1]]; K.quad('X', G, [...p, h0], [...q, h0], [...q, hf(q)], [...p, hf(p)], C); }
    }
  };
  // vodorovný pás (římsa, kordon) po hraně A -> B
  const pas = (G, A, B, h, v, p, col, ext = 0) => K.box(naHrane(G, A, B), -ext, delka(A, B) + ext, -p, 0.02, h, h + v, col);
  // okna, která nejsou pod terénem mapy
  const okna = (G, A, B, poz, rady, o = {}) => {
    const H = naHrane(G, A, B);
    for (const r of rady) { const p = poz.filter((u) => K.vyskaF(H, u, -0.6) < r[0] + 0.15); if (p.length) K.okna(G, A, B, { pozice: p, pocet: p.length, sirka: 1.05, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, ...o, rady: [r] }); }
  };
  const osy = (L, n, okr = 1.3) => Array.from({ length: n }, (_, i) => (n > 1 ? okr + i * (L - 2 * okr) / (n - 1) : L / 2));
  // nadokenní římsa: 'troj' | 'seg' | rovná
  const fronton = (G, A, B, u, h, w, tvar) => {
    const p = tvar === 'troj' ? [[0, h], [w, h], [w / 2, h + 0.5]] : tvar === 'seg' ? [[0, h], [w, h], [w * 0.8, h + 0.3], [w / 2, h + 0.42], [w * 0.2, h + 0.3]] : [[0, h], [w, h], [w, h + 0.17], [0, h + 0.17]];
    const H = naHrane(G, A, B); K.profil(H, [u - w / 2, 0], [u + w / 2, 0], p, 0.2, BILA, { od: 0 });
  };
  const komin = (G, s, t, h0, h1, a = 0.45, b = 0.35, col = CIHLA) => { K.box(G, s - a, s + a, t - b, t + b, h0, h1, col); K.box(G, s - a - 0.08, s + a + 0.08, t - b - 0.08, t + b + 0.08, h1, h1 + 0.15, '#5a5650'); };
  // střešní okno ležící na profilu
  const stresni = (G, pr, s, t, w = 0.8, d = 1.2, col = '#a9bcc4') => { const q = (ds, dt, z) => [s + ds, t + dt, hp(pr, t + dt) + z]; K.quad('X', G, q(-w / 2 - 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, -d / 2 - 0.1, 0.07), q(w / 2 + 0.1, d / 2 + 0.1, 0.07), q(-w / 2 - 0.1, d / 2 + 0.1, 0.07), '#6d7276'); K.quad('X', G, q(-w / 2, -d / 2, 0.11), q(w / 2, -d / 2, 0.11), q(w / 2, d / 2, 0.11), q(-w / 2, d / 2, 0.11), col); };
  // ---------- blok 830 + 162 + 376: společné průčelí (parter s bosáží, 3 patra, silná římsa) na hraně A -> B ----------
  const KREM = '#ecdfc0', ERB = 33.4, PATRA = [21.2, 25.3, 29.3];
  const prucel = (G, A, B, O, parter, o = {}) => {
    const L = delka(A, B), H = naHrane(G, A, B);
    K.box(H, 0.02, L - 0.02, -0.08, 0, DNO, PATRA[0] - 0.4, parter);
    K.pasy(H, [0.02, -0.08], [L - 0.02, -0.08], 16.4, PATRA[0] - 0.4, 0.55, K.sv(parter, 0.87));
    okna(H, [0, -0.08], [L, -0.08], o.vchod === undefined ? O : O.filter((_, i) => i !== o.vchod), [[17.9, 20.1]], { pricle: BILA });
    if (o.vchod !== undefined) K.dvere(H, [0, -0.08], [L, -0.08], O[o.vchod], 1.5, 19.9, { h0: 15, barva: '#4c4038', ram: BILA, ramS: 0.2 });
    pas(G, A, B, PATRA[0] - 0.42, 0.42, 0.24, BILA);
    PATRA.forEach((f, i) => {
      okna(G, A, B, O, [[f + 0.9, f + 3.0]], { pricle: BILA });
      if (i < 2) O.forEach((u, k) => fronton(G, A, B, u, f + 3.2, 1.7, (k + i) % 2 ? 'rov' : 'troj'));
      if (i) { pas(G, A, B, f - 0.05, 0.2, 0.14, BILA); pas(G, A, B, f + 0.62, 0.12, 0.1, BILA); }
    });
    pas(G, A, B, ERB - 1.0, 0.3, 0.1, BILA);
    for (let u = 0.3; u < L; u += 0.6) K.box(H, u - 0.12, u + 0.12, -0.5, 0, ERB - 0.62, ERB - 0.3, BILA);
    pas(G, A, B, ERB - 0.3, 0.3, 0.65, BILA);
    K.box(H, 0, L, -0.62, 0.75, ERB, ERB + 0.1, '#a5473a');                                               // červený plech římsy
  };

  // ===== dům
  const G = ramec([1133.59, 1260.19], [1142.19, 1253.48]), L = 10.9, CERV = '#b04a40', ET = 36.0;
  const P = [[0, 0], [L, 0], [10.5, 12.3], [8.4, 12.3], [8.4, 14.6], [0.9, 14.4], [0.6, 7.1], [-0.3, 7.1]];
  K.hranol(G, P, DNO, ERB, KREM, { vicko: CERV, vickoBuf: 'R' });
  prucel(G, [0, 0], [L, 0], osy(L, 6, 1.1), '#e6d394', { vchod: 3 });
  K.box(G, -0.06, 0.06, -0.16, 0, DNO, ERB - 0.3, '#8f4a3c');                                             // svod na hranici s 830
  const pr = [[0.7, ET], [7, 39.6], [14.6, 36.9]], Q = [[0, 0.7], [L, 0.7], ...P.slice(2)];
  zdi(G, Q, ERB, ([, t]) => hp(pr, t), [7], '#e9dfc8');
  strecha(G, Q, pr, CERV);
  K.okna(G, [0, 0.7], [L, 0.7], { pocet: 6, okraj: 0.6, sirka: 1.0, rady: [[ERB + 0.65, ERB + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  pas(G, [0, 0.7], [L, 0.7], ET - 0.25, 0.3, 0.45, '#97392f');
  for (let s = 0.5; s < L; s += 0.75) K.tram(G, [s, 0.8, hp(pr, 0.8) + 0.03], [s, 6.9, hp(pr, 6.9) + 0.03], 0.06, 0.08, '#9c4037');
  // červený lem štítu nad 376
  K.tram(G, [L - 0.05, 0.5, ET + 0.05], [10.7, 7, 39.75], 0.4, 0.22, '#97392f'); K.tram(G, [10.7, 7, 39.75], [10.5, 12.4, hp(pr, 12.4) + 0.12], 0.4, 0.22, '#97392f');
  for (const s of [2.0, 7.6]) stresni(G, pr, s, 4.4, 0.8, 1.2, '#8fa5b4');
  for (const [s, t] of [[4.8, 10.0], [7.2, 11.6]]) stresni(G, pr, s, t, 0.7, 0.9, '#8fa5b4');
  for (const [s, t] of [[4.6, 2.2], [9.4, 3.0], [6.0, 5.8]]) K.box(G, s - 0.14, s + 0.14, t - 0.14, t + 0.14, 36, hp(pr, t) + 0.75, '#8f382f');
  komin(G, 8.6, 7.4, 39.2, 40.9, 0.55, 0.35, '#b9604f');
  for (const [A, B, n] of [[[8.4, 14.6], [0.9, 14.4], 3], [[10.5, 12.3], [8.4, 12.3], 1]]) okna(G, A, B, osy(delka(A, B), n, 1.2), [...PATRA, ERB].map((f) => [f + 0.9, f + 2.6]), { ramS: 0.08 });
}
