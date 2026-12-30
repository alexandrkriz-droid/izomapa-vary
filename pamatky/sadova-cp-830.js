// Sadová 830, bývalé sanatorium Columbus, nárožní dům do Sadové (SZ) a do náměstíčka (JZ). Krémová fasáda s bílým štukem,
// růžovooranžový bosovaný parter (na JZ dál od nároží žlutavý), 3 patra, silná římsa a nad ní nízké ustoupené podkrovní patro;
// na nároží nástavba s komolým jehlancem z lišejníkem porostlé krytiny a červenou čepičkou, červená plechová střecha se střešními
// okny a červenými komínky. Podle fotek 041 (nároží), 016 (střecha), ortofota a laseru DMP 1G; výšky podkroví z fotek.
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
  // balkon s kovovým zábradlím na hraně A -> B
  const balkon = (G, A, B, u0, u1, h, hl = 0.95, o = {}) => {
    const H = naHrane(G, A, B), z = o.zab || ZAB;
    K.box(H, u0, u1, -hl, 0, h - 0.2, h, o.deska || BILA, { dno: true });
    for (const u of [u0 + 0.35, u1 - 0.35]) K.box(H, u - 0.12, u + 0.12, -hl * 0.65, 0, h - 0.6, h - 0.2, o.deska || BILA);
    K.box(H, u0, u1, -hl, -hl + 0.06, h + 0.92, h + 1.0, z);
    for (const u of [u0, u1 - 0.06]) K.box(H, u, u + 0.06, -hl, 0, h + 0.92, h + 1.0, z);
    const n = Math.max(2, Math.round((u1 - u0) / 0.55));
    for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0 - 0.05) * i / n; K.box(H, u, u + 0.05, -hl, -hl + 0.05, h, h + 0.92, z); }
    for (const u of [u0, u1 - 0.05]) for (const k of [0.33, 0.66]) K.box(H, u, u + 0.05, -hl * k - 0.025, -hl * k + 0.025, h, h + 0.92, z);
  };
  // nadokenní římsa: 'troj' | 'seg' | rovná
  const fronton = (G, A, B, u, h, w, tvar) => {
    const p = tvar === 'troj' ? [[0, h], [w, h], [w / 2, h + 0.5]] : tvar === 'seg' ? [[0, h], [w, h], [w * 0.8, h + 0.3], [w / 2, h + 0.42], [w * 0.2, h + 0.3]] : [[0, h], [w, h], [w, h + 0.17], [0, h + 0.17]];
    const H = naHrane(G, A, B); K.profil(H, [u - w / 2, 0], [u + w / 2, 0], p, 0.2, BILA, { od: 0 });
  };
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
  const G = ramec([1119.48, 1270.31], [1133.59, 1260.19]), L = 17.36, CERV = '#b04a40', PZ = '#e0a384';
  const P = [[0, 0], [L, 0], [17.2, 7.1], [14.6, 7.3], [14.6, 10.7], [13.4, 10.7], [13.4, 15.3], [0.6, 15.6]];
  const H = G.sub(0.6, 15.6, Math.atan2(-15.6, -0.6)), LH = Math.hypot(15.6, 0.6);                        // SZ průčelí: s od 2026 k nároží
  const NAR = 5.0, ET = 36.0;                                                                            // šířka nároží, okap podkroví
  K.hranol(G, P, DNO, ERB, KREM, { vicko: CERV, vickoBuf: 'R' });
  const J = [1.45, 3.45, 6.3, 8.3, 10.6, 12.6, 14.4, 16.1], Z = [1.4, 3.6, 5.8, 8.0, 11.6, 13.6];
  prucel(G, [0, 0], [L, 0], J, '#e6d394'); prucel(H, [0, 0], [LH, 0], Z, PZ, { vchod: 2 });
  // nárožní rizalit s bosáží a balkony
  K.box(G, -0.02, NAR, -0.2, 0, DNO, PATRA[0] - 0.42, PZ);
  okna(G, [0, -0.2], [L, -0.2], [1.45, 3.45], [[17.9, 20.1]], { pricle: BILA });
  for (const [F, us] of [[G, [0.28, NAR - 0.1]], [H, [LH - 0.28, LH - NAR + 0.1]]]) for (const u of us) for (let h = PATRA[0] + 0.15; h < ERB - 1.4; h += 0.62) K.box(F, u - 0.3, u + 0.3, -0.16, 0, h, h + 0.46, '#f3ecd9');
  balkon(G, [0, 0], [L, 0], 0.7, 4.3, PATRA[0] + 0.1); balkon(G, [0, 0], [L, 0], 0.7, 4.3, PATRA[1] + 0.1);
  balkon(H, [0, 0], [LH, 0], LH - 4.2, LH - 0.8, PATRA[0] + 0.1);
  // podkrovní patro, ustoupené o 0,7 m od obou ulic
  const pr = [[0.7, ET], [7, 39.6], [15.6, 38.2]], hf = ([s, t]) => Math.min(hp(pr, t), ET + Math.max(0, s - 0.9) * 0.6);
  const Q = [[0.75, 0.7], [L, 0.7], [17.2, 7.1], [14.6, 7.3], [14.6, 10.7], [13.4, 10.7], [13.4, 15.3], [1.3, 15.6]];
  zdi(G, Q, ERB, hf, [7], '#e6dcc6');
  K.okna(G, [0.75, 0.7], [L, 0.7], { pozice: [5.7, 7.5, 9.3, 11.1, 12.9, 14.7], pocet: 6, sirka: 1.0, rady: [[ERB + 0.65, ERB + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  K.okna(H, [0, 0.7], [LH, 0.7], { pozice: [1.4, 3.4, 5.4, 7.4, 9.3], pocet: 5, sirka: 1.0, rady: [[ERB + 0.65, ERB + 2.0]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  // střecha: hlavní plocha a valba nad SZ průčelím
  const R = [[0.9, 0.7], [L, 0.7], [17.2, 7.1], [14.6, 7.3], [14.6, 10.7], [13.4, 10.7], [13.4, 15.3], [4.6, 15.6], [6.9, 7]];
  strecha(G, R, pr, CERV);
  K.quad('R', G, [0.9, 0.7, ET], [6.9, 7, 39.6], [4.6, 15.6, 38.2], [1.2, 15.6, ET + 0.15], K.sv(CERV, 0.95));
  pas(G, [0.4, 0.7], [L, 0.7], ET - 0.25, 0.3, 0.45, '#97392f'); pas(H, [0, 0.7], [LH, 0.7], ET - 0.25, 0.3, 0.45, '#97392f');
  for (let s = 7.4; s < L; s += 0.75) K.tram(G, [s, 0.8, hp(pr, 0.8) + 0.03], [s, 6.9, hp(pr, 6.9) + 0.03], 0.06, 0.08, '#9c4037');      // stojaté drážky
  for (const s of [7.4, 9.9, 12.9]) stresni(G, pr, s, 4.6, 0.8, 1.2, '#8fa5b4');
  for (const [s, t] of [[6.6, 2.2], [9.0, 2.6], [11.4, 2.4], [14.2, 2.6], [15.6, 5.2], [11.4, 6.2]]) K.box(G, s - 0.14, s + 0.14, t - 0.14, t + 0.14, 36, hp(pr, t) + 0.75, '#8f382f');
  K.box(G, 9.6, 12.6, 7.4, 9.8, 38.4, 40.1, CERV);                                                       // červená nástavba za hřebenem
  // nárožní nástavba s komolým jehlancem
  const c = NAR / 2 + 0.05, a = NAR / 2 - 0.15, V = 37.5;
  K.box(G, c - a, c + a, c - a, c + a, ERB, V, KREM);
  const N = [[c - a, c - a], [c + a, c - a], [c + a, c + a], [c - a, c + a]];
  for (let i = 0; i < 4; i++) K.okna(G, N[i], N[(i + 1) % 4], { pozice: [1.35, 3.35], pocet: 2, sirka: 1.05, rady: [[ERB + 1.0, ERB + 2.9]], sklo: SKLO, ram: BILA, ramS: 0.12, parapet: false });
  K.rimsa(G, N, V - 0.3, 0.3, 0.3, BILA, { top: '#a5473a' });
  K.jehlan(G, c, c, (a + 0.25) * Math.SQRT2, (a - 0.75) * Math.SQRT2, V, V + 2.9, 4, '#7d7263');
  K.jehlan(G, c, c, (a - 0.6) * Math.SQRT2, 0.5, V + 2.9, V + 3.45, 4, '#b5574a'); K.box(G, c - a + 0.6, c + a - 0.6, c - a + 0.6, c + a - 0.6, V + 2.75, V + 2.95, '#97392f');
  K.box(G, c - 0.04, c + 0.04, c - 0.04, c + 0.04, V + 3.3, V + 5.0, ZAB);
  // dvorní stěny
  for (const [A, B, n] of [[[13.4, 10.7], [13.4, 15.3], 2], [[17.2, 7.1], [14.6, 7.3], 1]]) okna(G, A, B, osy(delka(A, B), n, 1.2), [...PATRA, ERB].map((f) => [f + 0.9, f + 2.6]), { ramS: 0.08 });
}
