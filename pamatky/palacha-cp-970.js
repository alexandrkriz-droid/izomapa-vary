// nábřeží Jana Palacha 970: krémově žlutý dům, krajní rizality s balkony na konzolách a dvě vysoké prohnuté červené věžičky
// s kovaným hřebínkem. Podle Commons 059, 053, 057, 158, orta a laseru (zlom 396,4, hřeben 398,5 m n. m.); římsa 393,6 (o ~2 m níž než sousední nároží) a výška věžiček odhad ze 059.
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 386.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(831.05, 1821.28), O1 = w(838.92, 1806.71), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 14.2, E = 393.6, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#e4d19c', ST = '#f0e4be', STIN = '#c8b47f', BILA = '#f6f2e6', SKLO = '#46525e', PLECH = '#8b6a60', VIK = '#8a3b36', STITY = '#d6cdb4', CERV = '#9b554b', VINA = '#7f3530';
  const RADY = [[382.5, 384.6], [386.2, 388.3], [389.9, 391.8]];
  // okno na průčelí Z ve vzdálenosti u, r = [spodek, vršek]
  const okno = (Z, u, r, w, o = {}) => K.okna(Z, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [r], sklo: SKLO, ram: ST, ramS: 0.17, parapet: true, pricle: BILA, ...o });
  // nadokenní štuk: 'troj' trojúhelník, 'vlna' vlnovka, 'pul' oblouk, 'rov' rovná římsa (m = polovina šířky, h = spodek)
  const nad = (Z, u, m, h, typ) => {
    if (typ === 'rov') { K.box(Z, u - m, u + m, -0.26, 0, h, h + 0.24, ST, { dno: true }); return; }
    const p = typ === 'troj' ? [[0, h], [2 * m, h], [2 * m, h + 0.15], [m, h + 0.75], [0, h + 0.15]]
      : typ === 'vlna' ? [[0, h], [2 * m, h], [2 * m - 0.1, h + 0.3], [m + 0.3, h + 0.7], [m - 0.3, h + 0.7], [0.1, h + 0.3]]
        : [[0, h], [2 * m, h], [1.7 * m, h + 0.4], [1.3 * m, h + 0.62], [0.7 * m, h + 0.62], [0.3 * m, h + 0.4]];
    K.profil(Z, [u - m, 0], [u + m, 0], p, 0.26, ST, { bok: STIN });
  };
  // hlavní římsa s konzolkami a patrové římsy v úseku s0..s1 průčelí Z
  const rimsy = (Z, s0, s1, kordony, barva = ST, krok = 0.75) => {
    for (const h of kordony) K.box(Z, s0, s1, -0.3, 0, h, h + 0.32, barva, { dno: true });
    K.box(Z, s0, s1, -0.3, 0, E - 0.8, E - 0.4, ST); K.box(Z, s0, s1, -0.7, 0.3, E - 0.4, E, barva, { dno: true, top: PLECH });
    for (let s = s0 + 0.4; s < s1; s += krok) K.box(Z, s - 0.12, s + 0.12, -0.6, 0, E - 0.75, E - 0.4, STIN);
  };
  // zděný vikýř nad hlavní římsou: W šířka, v výška čela, o.typ štítek 'pul' | 'troj' | 'rov', o.n počet oken, o.d hloubka
  const vikyr = (Z, u, W, v, o = {}) => {
    const h = E + v, t = o.typ || 'pul', n = o.n || 1, d = o.d || 2.6, k = Math.min(0.75, W * 0.3), p = [[0, E], [W, E], [W, h]];
    if (t === 'pul') for (let i = 1; i < 8; i++) p.push([W * (1 - i / 8), h + Math.sin(Math.PI * i / 8) * k]); else if (t === 'troj') p.push([W / 2, h + k]);
    p.push([0, h]);
    K.box(Z, u - W / 2, u + W / 2, 0.2, d, E, h, ZED, { top: VIK });
    if (t !== 'rov') K.sedlo(Z, u - W / 2, u + W / 2, 0.2, d, h, k * 0.9, VIK, { osa: 't', presah: 0.05, stit: ZED, tasky: false });
    K.profil(Z, [u - W / 2, 0.2], [u + W / 2, 0.2], p, 0.14, ZED, { bok: STIN }); K.lem(Z, [u - W / 2, 0.2], [u + W / 2, 0.2], p.slice(2), ST, 0.16, 0.45, -0.05);
    if (o.slepy) return;
    const w = o.w || (n > 1 ? Math.min(0.85, W / n - 0.45) : W * 0.52);
    K.okna(Z, [u - W / 2, 0.05], [u + W / 2, 0.05], { pocet: n, pozice: n > 1 ? [W / 2 - w * 0.72, W / 2 + w * 0.72] : [W / 2], sirka: w, rady: [[E + 0.55, h - 0.3]], oblouk: o.obl, sklo: SKLO, ram: ST, ramS: 0.12, parapet: false });
  };
  // balkon s kovaným zábradlím na konzolách (w šířka, k vyložení)
  const balkon = (Z, u, w, h, k, zab, krok = 0.3) => {
    K.box(Z, u - w / 2, u + w / 2, -k, 0, h - 0.28, h, ST, { dno: true }); for (const q of [-1, 1]) K.box(Z, u + q * w * 0.36 - 0.14, u + q * w * 0.36 + 0.14, -k * 0.7, 0, h - 0.85, h - 0.28, STIN, { dno: true });
    const b = (a, c) => { K.tram(Z, [...a, h + 0.9], [...c, h + 0.9], 0.09, 0.09, zab); const l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(l / krok)); for (let i = 0; i <= n; i++) K.tram(Z, [a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n, h], [a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n, h + 0.9], 0.06, 0.06, zab); };
    const y = -k + 0.06, x = w / 2 - 0.06; b([u - x, y], [u + x, y]); b([u - x, 0], [u - x, y]); b([u + x, y], [u + x, 0]);
  };
  // prohnutá komolá věžička s plošinkou a kovaným hřebínkem (r poloměr k rohu, h0 spodek, v výška k plošince)
  const vezicka = (F, s, t, r, h0, v, barva, hrany, da = 0) => {
    const V = F.sub(s, t, da), pr = [[1.0, 0], [0.74, 0.28], [0.56, 0.6], [0.48, 0.88]];
    for (let i = 0; i < 3; i++) {
      K.jehlan(V, 0, 0, pr[i][0] * r, pr[i + 1][0] * r, h0 + pr[i][1] * v, h0 + pr[i + 1][1] * v, 4, barva);
      for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, b = (m) => [Math.cos(a) * pr[m][0] * r, Math.sin(a) * pr[m][0] * r, h0 + pr[m][1] * v]; K.tram(V, b(i), b(i + 1), 0.22, 0.22, hrany); }
    }
    K.jehlan(V, 0, 0, r * 0.48, r * 0.74, h0 + v * 0.88, h0 + v, 4, hrany, { vicko: true });
    const q = r * 0.42, z = h0 + v, zl = '#5a3a36';
    for (const [a, b, c, d] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) {
      K.tram(V, [a * q, b * q, z + 0.6], [c * q, d * q, z + 0.6], 0.07, 0.07, zl);
      for (const k of [0, 0.33, 0.67]) K.tram(V, [(a + (c - a) * k) * q, (b + (d - b) * k) * q, z], [(a + (c - a) * k) * q, (b + (d - b) * k) * q, z + (k ? 0.75 : 1.1)], 0.07, 0.07, zl);
    }
  };
  // střecha podle laserového řezu: strmá mansarda u průčelí, mírný přední pás, hřeben a zadní pás; prof = [[t, h, barva úseku]…]
  const strecha = (prof) => {
    for (let i = 0; i + 1 < prof.length; i++) { const [t0, h0, b] = prof[i], [t1, h1] = prof[i + 1]; K.quad('R', G, [0, t0, h0], [L, t0, h0], [L, t1, h1], [0, t1, h1], b); }
    const p = [...prof.map(([t, h]) => [t, h - 0.03]), [prof[prof.length - 1][0], E - 0.5], [0, E - 0.5]];
    K.profil(G, [0, 0], [0, D], p, 0.12, STITY); K.profil(G, [L, 0], [L, D], p, 0.12, STITY, { od: -0.12 });
  };
  // dvorní strana (odhad): hladká omítka, pravidelná okna v patrech nad terénem
  const dvur = (a, b, pocet) => {
    const z = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + 1))), r = [0, 1, 2, 3, 4].map((i) => [E - 0.9 - i * 3.85, E + 0.9 - i * 3.85]).filter(([h]) => h > z + 0.4);
    K.okna(G, a, b, { pocet, rady: r, sirka: 1.1, okraj: 1.4, sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
  };
  const komin = (s, t, w, d, h) => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, 396, h, '#d9d2c2', { top: '#55514c' }); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h - 0.35, h - 0.15, '#c4bcab'); };
  // vchod se dvěma stupni
  const vchod = (Z, u, w, barva) => { K.okna(Z, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[z0, 379.6]], sklo: barva, ram: ST, ramS: 0.14, parapet: false, sviti: 0, od: 0.2 }); for (const [y, h] of [[1.0, 0.18], [0.6, 0.36]]) K.box(Z, u - w / 2 - 0.2, u + w / 2 + 0.2, -y, 0, z0 - 0.6, z0 + h, '#8b857c'); };
  K.hranol(G, K.pudorys(0, G), DNO, E, ZED, { vicko: false }); K.box(G, 5.2, L, D - 0.3, D, E - 0.1, 396.2, ZED);
  strecha([[0.1, E, VIK], [1.05, 396.4, CERV], [4.4, 397.0, CERV], [7.0, 398.5, '#8f4c44'], [10.0, 396.8, CERV], [13.75, 396.2]]);
  // parter: bosáž, okna a vchod vpravo
  K.box(G, 0, L, -0.12, 0, DNO, 380.9, '#dcc88f'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.75, '#9a968c'); K.pasy(G, A, B, z0 + 0.75, 380.7, 0.5, '#c6b078', { od: 0.14 });
  for (const u of [1.6, 3.0, 6.1, L / 2, L - 6.1]) okno(G.sub(0, -0.15), u, [z0 + 1.5, 380.0], 1.0); vchod(G, L - 2.3, 2.0, '#4a3a30');
  const Z = G.sub(0, -0.3);
  for (const u of [2.3, L - 2.3]) {
    K.box(G, u - 2.1, u + 2.1, -0.3, 0, 380.9, E, ZED);
    for (const d of [-0.72, 0.72]) { okno(Z, u + d, [381.95, 384.6], 0.95); okno(Z, u + d, [385.65, 387.9], 0.95, { oblouk: 'pul' }); okno(Z, u + d, RADY[2], 0.95); }
    balkon(Z, u, 3.3, 381.95, 0.95, '#7b7468', 0.4); balkon(Z, u, 3.3, 385.65, 0.95, '#7b7468', 0.4); nad(Z, u, 1.5, 388.55, 'pul'); nad(Z, u, 1.45, 392.1, 'rov');
    K.pilastry(Z, A, B, [u - 1.85, u + 1.85], 0.36, 0.14, 381.4, 392.8, ST); vikyr(Z, u, 2.8, 2.3, { typ: 'troj', n: 2, d: 2.4 });
    vezicka(G, u, 3.5, 2.8, 396.4, 4.9, VINA, '#a34a40');
  }
  for (const u of [6.1, L / 2, L - 6.1]) {
    RADY.forEach((r) => okno(G, u, r, 1.05)); nad(G, u, 0.85, 384.9, 'vlna'); nad(G, u, 0.85, 388.4, 'vlna'); nad(G, u, 0.75, 392.1, 'rov'); vikyr(G, u, 1.3, 2.0, { typ: 'troj' });
  }
  rimsy(G, 0, L, [380.9, 389.1]); for (const u of [2.3, L - 2.3]) rimsy(Z, u - 2.1, u + 2.1, [380.9, 389.1]);
  dvur([L, D + 0.5], [5.4, D + 0.5], 4); komin(0.8, 7.6, 0.8, 1.6, 399.4); komin(L - 0.9, 8.0, 0.8, 1.8, 399.4); komin(6.4, 8.4, 1.2, 0.7, 399.2); komin(10.2, 8.4, 0.7, 0.7, 399.2);
}
