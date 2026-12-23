// Zámecký vrch 411: nejvyšší dům bloku mezi č. p. 412 (S) a uličkou k č. p. 2114 (J). Oranžově růžová fasáda, do ulice (SV)
// předsazený arkýř s plnými pásy parapetů nad sebou, nad ním terasa s vínovým zábradlím a ustoupené podkroví s oblým štítem
// (čtyři okna se špičkou, střílnové okénko). Celý dům kryje vysoká valená střecha z červeného plechu (osa JZ–SV).
// Podle fotek z Commons (zamecky-vrch 015: celé průčelí se střechou, 094/095 detail), ortofota (červený plech) a laseru DMP 1G
// (hřeben 425,2 m n. m., okraje ~422–424). Jihozápadní a jihovýchodní strana jsou odhad (z orta jen světlá zeď).
export default function (M, K) {
  const DL = 5.3;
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
  // nízký válcový obrys (oblouk) nad stěnou: valená střecha s čelem
  const oblouk = (L, h, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [L / 2 + Math.cos(a) * L / 2, h + Math.sin(a) * v]; });
  const komin = (x, y, h0, h1, col = '#a4664a', a = 0.4) => { const [s, t] = w([x, y]); K.box(S, s - a, s + a, t - a, t + a, e(h0), e(h1), col, { top: '#4e4a45' }); };
  const JV = [1433.89, 1114.09], SV = [1428.44, 1122.16], SZ = [1418.5, 1115.84], JZ = [1420.96, 1105.98], P = [JV, SV, SZ, JZ];
  const ZED = '#d9a386', PAS = '#dcb09c', SVET = '#ecd9c8', SOKL = '#9b8d82', PLECH = '#96413b', ZAB = '#6d2f2f', RAM = '#efe9df';
  const HE = 29.4, HV = 35.3;
  hr(P, null, 11.6, SOKL); hr(P, 11.6, HE, ZED);
  // valená střecha: oblouky nad průčelím (JV -> SV) a nad zadní stěnou (JZ -> SZ)
  const N = 14, obl = (A, B, k) => { const a = Math.PI * k / N, u = 0.5 - Math.cos(a) / 2; return [...mid(A, B, u), HE + Math.pow(Math.sin(a), 0.85) * (HV - HE)]; };
  const pr0 = mid(JV, JZ, -0.02), pr1 = mid(SV, SZ, -0.02), zd0 = mid(JV, JZ, 1.02), zd1 = mid(SV, SZ, 1.02);
  for (let k = 0; k < N; k++) {
    const a = obl(pr0, pr1, k), b = obl(pr0, pr1, k + 1), c = obl(zd0, zd1, k + 1), d = obl(zd0, zd1, k);
    pl([a, b, c, d], k % 2 ? PLECH : K.sv(PLECH, 0.95), false);
  }
  const celo = (A, B) => { const L = seg(A, B).L; st(A, B, HE - 0.1, Array.from({ length: N + 1 }, (_, k) => { const a = Math.PI * k / N; return [L * (0.5 - Math.cos(a) / 2), HE + Math.pow(Math.sin(a), 0.85) * (HV - HE) - 0.05]; }), ZED); };
  celo(JV, SV); celo(SZ, JZ);
  // zadní (JZ) strana do uličky – z mapy nejvíc vidět, členění odhadem
  const RADY = [[15.9, 17.5], [19.3, 20.9], [22.7, 24.3], [26.1, 27.7]];
  ok(SZ, JZ, [1.7, 5.1, 8.5], 1.15, RADY, { ram: RAM, pricle: RAM, parapet: true });
  ok(SZ, JZ, [3.5, 6.7], 1.0, [[30.2, 31.8]], { ram: RAM, pricle: RAM });
  ok(SZ, JZ, [5.1], 0.6, [[33.0, 33.9]], { ram: RAM });
  pas(SZ, JZ, HE - 0.35, 0.3, 0.2, SVET);
  // jihovýchodní strana k č. p. 2114
  ok(JZ, JV, [2.2, 5.6, 9.2, 12.6], 1.05, RADY, { ram: RAM, pricle: RAM });
  pas(JZ, JV, HE - 0.35, 0.35, 0.3, SVET);
  bx(JZ, JV, 1.9, 5.0, 0, 3.6, HE - 1, 33.4, ZED, { top: PLECH });
  ok(JZ, JV, [3.4], 1.3, [[30.6, 32.4]], { ram: RAM, pricle: RAM });
  // průčelí do ulice: arkýř s pásy
  const a0 = 1.6, a1 = 8.6;
  ok(JV, SV, [0.8], 0.8, [[15.6, 17.4], [19.1, 20.9], [22.6, 24.4], [26.0, 27.6]], { ram: RAM });
  bx(JV, SV, a0, a1, 1.0, 0, 14.2, 28.5, ZED);
  for (const h of [14.2, 17.8, 21.3, 24.8]) { bx(JV, SV, a0 - 0.15, a1 + 0.15, 1.25, 0, h, h + 1.3, PAS); bx(JV, SV, a0 - 0.2, a1 + 0.2, 1.35, 0, h + 1.3, h + 1.42, SVET); }
  bx(JV, SV, a0 - 0.2, a1 + 0.2, 1.35, 0, 28.1, 28.6, SVET);
  ok(JV, SV, [2.5, 4.2, 5.9, 7.6], 1.1, [[15.7, 17.6], [19.3, 21.1], [22.8, 24.6], [26.3, 28.0]], { ram: RAM, pricle: RAM, od: 1.04 });
  bx(JV, SV, a0, a1, 1.2, -1.13, 28.6, 29.6, ZAB);
  ok(JV, SV, [2.9, 4.3, 5.6, 7.0], 0.8, [[29.9, 31.5]], { ram: SVET, oblouk: 'lom', sviti: 0.2 });
  ok(JV, SV, [4.9], 0.5, [[33.2, 33.9]], { ram: SVET, oblouk: 'lom', sviti: 0 });
  ok(JV, SV, [2.6, 6.2, 7.9], 1.5, [[10.9, 13.4]], { ram: SVET, vzdy: 1, sviti: 0.7 });
  { const { G } = seg(JV, SV); K.dvere(G, [0, 0], [9.7, 0], 4.4, 1.3, e(13.2), { h0: e(10.6), oblouk: 'pul', ram: SVET, ramS: 0.2 }); }
  // komín se stožárem antény
  { const [x, y] = mid(mid(JZ, SZ), mid(JV, SV), 0.42); komin(x, y, 34, 36.9, '#c08a6c'); const [s, t] = w([x, y]); K.box(S, s - 0.05, s + 0.05, t - 0.05, t + 0.05, e(36.9), e(41), '#5a5c5e'); }
  { const [x, y] = mid(SZ, SV, 0.62); komin(x + 0.5, y - 0.9, 30, 35.8, '#d9d0c4', 0.55); }
}
