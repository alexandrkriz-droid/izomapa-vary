// MAKRO Cash & Carry, Obchodní 33, Jenišov (Karlovy Vary) – velkoobchodní hala. Modelář: modelar-27c.
// BEZ FOTKY (Commons nic nevrátil) – podle ortofota ČÚZK a laseru DMP 1G, vzhled odhadnut.
// Plochá hala ~126 × 102 m, atika 10 m (laser medián 9,8, p90 10,4), bílá střecha s tmavšími poli krytiny, světlíky
// v rastru, bloky vzduchotechniky (laser do 13 m), na východě nižší pás techniky a výběžek na SV. Vstup na JZ rohu jižní
// fasády pod obloukovým modrým přístřeškem (ortofoto). Na severu rampy k zásobovacímu dvoru. Na jižní fasádu navazuje
// sousední hala (cf07089f), tam zeď bez oken. Fasády světle šedý plech, tlumeně modrý pás pod atikou. Žádná loga ani nápisy.
// Rámec G: s ≈ východ, t ≈ sever (natočení rámu + 180°), souřadnice z půdorysu dat.
export default function (M, K) {
  const G = K.ramec(M.ram.x, M.ram.y, M.g, M.ram.a + Math.PI), D = K.dno;
  const PLECH = '#d2d4d2', SPARA = '#b5b9b9', SOKL = '#7b7f81', ATIKA = '#a9aeb1', MODRA = '#4f6684', MODRA2 = '#5d7391';
  const STRECHA = '#dddcd6', TMAVA = '#9a9ea0', SEDA = '#acafae', TECH = '#c3c6c7', TECH2 = '#9da3a7';
  const SKLO = '#3b4651', VRATA = '#7e8489';
  const Z0 = 1.5, H = Z0 + 10.0, HE = Z0 + 8.0;
  const g = (s, t) => K.vyskaF(G, s, t);
  const orez = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out;
  };
  const P = K.pudorys(0, G, 0.3);
  const SE = 39.0;                                           // hranice východního nižšího pásu techniky
  const HL = orez(P, (q) => SE - q[0]), VY = orez(P, (q) => q[0] - SE);

  const blok = (Q, h, strecha, o = {}) => {
    K.hranol(G, Q, D, h, PLECH, { vicko: false });
    for (const e of K.hrany(G, Q)) {
      if (e.soused > 0.5) continue;
      if (e.L > 4) K.pasy(G, e.A, e.B, Z0 + 1.0, h - 1.4, 1.3, SPARA, { od: 0.02 });
      const off = (p) => [p[0] + e.n[0] * 0.04, p[1] + e.n[1] * 0.04];
      K.quad('X', G, [...off(e.A), D], [...off(e.B), D], [...off(e.B), Math.min(h, Z0 + 0.8)], [...off(e.A), Math.min(h, Z0 + 0.8)], SOKL);
      K.quad('X', G, [...off(e.A), h - 1.3], [...off(e.B), h - 1.3], [...off(e.B), h - 0.5], [...off(e.A), h - 0.5], o.pas || MODRA);
    }
    K.rimsa(G, Q, h - 0.5, 0.5, 0.06, ATIKA, { top: '#9aa0a3' });
    K.deska(G, K.odsad(Q, -0.25), h - 0.2, strecha, { buf: 'R' });
  };
  blok(HL, H, STRECHA);
  blok(VY, HE, SEDA, { pas: MODRA2 });

  // ---------- pole tmavší krytiny (ortofoto) ----------
  const pole = (s, t, w, d, col) => K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, H - 0.2, H - 0.12, col);
  pole(-50, 36.5, 12, 13, TMAVA); pole(0, 34, 19, 8, TMAVA); pole(25, 36, 26, 14, SEDA); pole(-37, 9, 14, 14, TMAVA);
  pole(1, -6.5, 6.5, 13, TMAVA); pole(7, -20, 8.5, 13, TMAVA); pole(-25.5, -33, 12, 10, TMAVA); pole(-43, -44, 38, 12, '#c4c5c2');

  // ---------- světlíky v rastru a vzduchotechnika ----------
  for (let s = -57; s < 36; s += 14.5) for (let t = -42; t < 44; t += 14) {
    if (K.hash(s, t) < 0.2) continue;
    K.box(G, s - 0.9, s + 0.9, t - 0.9, t + 0.9, H - 0.2, H + 0.45, '#e9eae6', { top: '#a9b7bf' });
  }
  const tech = (s, t, w, d, v, col = TECH) => K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, H - 0.2, H + v, col, { top: K.sv(col, 1.06) });
  tech(27, -5.5, 20, 4, 2.6); tech(21, -10, 6, 5, 3.0, TECH2); tech(34, -12, 6, 5, 3.1, TECH2); tech(31, -1, 3, 4, 1.4);
  tech(-48, -6.5, 6, 9, 3.0); tech(-45, -3, 3, 3, 1.6, TECH2);
  K.box(G, 41, 50, 32, 44, HE - 0.2, HE + 2.2, TECH, { top: '#cfd2d3' });
  for (let t = -45; t < 12; t += 7) K.box(G, 43, 47, t, t + 4, HE - 0.2, HE + 1.6, TECH2, { top: TECH });

  // ---------- fasády ----------
  for (const e of K.hrany(G, P)) {
    if (e.soused > 0.5) continue;
    const z = g((e.A[0] + e.B[0]) / 2 + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), zz = Math.max(z, Z0 - 0.2);
    if (e.n[1] > 0.9 && e.L > 60) K.okna(G, e.A, e.B, { rady: [[zz, zz + 3.6]], rozestup: 6, sirka: 3.0, okraj: 8, sklo: VRATA, ram: SOKL, ramS: 0.12, parapet: false, sviti: 0 });   // rampy
    if (e.n[0] > 0.9 && e.L > 30) K.okna(G, e.A, e.B, { rady: [[Math.max(zz, Z0), Math.max(zz, Z0) + 3.6]], pocet: 2, sirka: 4, okraj: 10, sklo: VRATA, ram: SOKL, ramS: 0.12, parapet: false, sviti: 0 });
  }
  // jižní fasáda západní části (vstup), na zbytek navazuje sousední hala
  {
    const A = [-63.4, -51.1], B = [52.7, -51.1], B2 = [-35, -51.1], ZV = Math.max(Z0, g(-47, -54));
    K.okna(G, A, B2, { rady: [[ZV + 0.2, ZV + 3.4]], rozestup: 3.2, sirka: 2.6, okraj: 2.5, sklo: SKLO, ram: '#8f969b', ramS: 0.08, parapet: false, sviti: 0.5, od: 0.05 });
    K.okna(G, A, B2, { rady: [[ZV + 5.2, ZV + 6.6]], rozestup: 3.2, sirka: 2.6, okraj: 2.5, sklo: '#5d6a76', ram: null, parapet: false, sviti: 0.2, od: 0.05 });
    // obloukový přístřešek nad vstupem (ortofoto: modrý oblouk, s ≈ −47)
    const R = 8.5, n = 10, sc = -47, tc = -51.1;
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n;
      const p = (a, r) => [sc + Math.cos(a) * r, tc - Math.sin(a) * r * 0.55];
      K.quad('X', G, [...p(a0, R), ZV + 4.2], [...p(a1, R), ZV + 4.2], [...p(a1, 0.01), ZV + 4.2], [...p(a0, 0.01), ZV + 4.2], MODRA, [0, 1, 1, 0]);
      K.quad('X', G, [...p(a1, R), ZV + 3.8], [...p(a0, R), ZV + 3.8], [...p(a0, R), ZV + 4.4], [...p(a1, R), ZV + 4.4], MODRA2);
    }
    for (const a of [0.35, 1.2, 1.95, 2.8]) { const s = sc + Math.cos(a) * (R - 0.6), t = tc - Math.sin(a) * (R - 0.6) * 0.55; K.box(G, s - 0.15, s + 0.15, t - 0.15, t + 0.15, Math.min(ZV, g(s, t)) - 0.3, ZV + 3.8, '#9ea4a8'); }
    K.dvere(G, A, B2, 16.4, 6.0, ZV + 3.2, { barva: SKLO, ram: '#8f969b', ramS: 0.12, h0: ZV });
  }
}
