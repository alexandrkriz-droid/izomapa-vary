// nábřeží Jana Palacha 969: lososově oranžový neobarokní dům, krajní arkýře nesené sochami, oblý balkonek s truhlíky uprostřed,
// vínová mansarda se dvěma červenými kopulkami. Podle Commons 056, 041, 059, 053, orta a laseru (římsa ~394,1, hřeben 398,5 m n. m.); výška kopulek odhad ze 059.
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 386.5, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(838.92, 1806.71), O1 = w(846.24, 1793.13), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 14.7, E = 394.1, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#d98f6b', ST = '#e6ab8c', STIN = '#bd7657', BILA = '#f6f0e6', SKLO = '#46525e', PLECH = '#94635a', VIK = '#8f3d38', STITY = '#d3c3b2', CERV = '#a8493e', KOP = '#983a33';
  const RADY = [[382.7, 384.8], [386.5, 388.6], [390.2, 392.2]];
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
  // půlkruhový balkon na oblé konzole (r poloměr); zab = barva zábradlí, plne = plná zděná poprsnice
  const oblyBalkon = (Z, u, r, h, zab, plne) => {
    const n = 8, b = (q, i) => [u + Math.cos(Math.PI + Math.PI * i / n) * q, Math.sin(Math.PI + Math.PI * i / n) * q];
    const P = Array.from({ length: n + 1 }, (_, i) => b(r, i)); K.hranol(Z, P, h - 0.25, h, ST);
    for (let i = 0; i < n; i++) for (const [q0, q1, d0, d1] of [[0.35, 0.8, 1.3, 0.75], [0.8, 0.94, 0.75, 0.25]]) K.quad('X', Z, [...b(r * q0, i), h - d0], [...b(r * q0, i + 1), h - d0], [...b(r * q1, i + 1), h - d1], [...b(r * q1, i), h - d1], i % 2 ? STIN : ST);
    for (let i = 0; i < n; i++) {
      if (plne) K.quad('X', Z, [...P[i], h], [...P[i + 1], h], [...P[i + 1], h + 0.85], [...P[i], h + 0.85], zab);
      K.tram(Z, [...P[i], h + 0.9], [...P[i + 1], h + 0.9], 0.12, 0.12, zab);
      if (!plne) for (const k of [0, 0.5]) { const x = P[i][0] + (P[i + 1][0] - P[i][0]) * k, y = P[i][1] + (P[i + 1][1] - P[i][1]) * k; K.tram(Z, [x, y, h], [x, y, h + 0.9], 0.07, 0.07, zab); }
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
  // výkladec: tmavé sklo v rámu s poutcem, od soklu k pásu nad parterem
  const vyklad = (Z, u, w, ram, h1 = 380.5) => { K.okna(Z, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[z0 + 0.75, h1]], sklo: '#2c343e', ram, ramS: 0.16, parapet: false, sviti: 0.8, od: 0.2 }); K.box(Z, u - w / 2, u + w / 2, -0.28, 0, h1 - 1.15, h1 - 1.0, ram); K.box(Z, u - 0.05, u + 0.05, -0.27, 0, z0 + 0.75, h1, ram); };
  // vchod se dvěma stupni
  const vchod = (Z, u, w, barva) => { K.okna(Z, A, B, { pozice: [u], pocet: 1, sirka: w, rady: [[z0, 379.6]], sklo: barva, ram: ST, ramS: 0.14, parapet: false, sviti: 0, od: 0.2 }); for (const [y, h] of [[1.0, 0.18], [0.6, 0.36]]) K.box(Z, u - w / 2 - 0.2, u + w / 2 + 0.2, -y, 0, z0 - 0.6, z0 + h, '#8b857c'); };
  K.hranol(G, K.pudorys(0, G), DNO, E, ZED, { vicko: false }); K.box(G, 0, L, D - 0.3, D, E - 0.1, 396.2, ZED);
  strecha([[0.1, E, VIK], [0.95, 396.4, CERV], [4.4, 397.0, CERV], [7.0, 398.5, '#9c423a'], [10.0, 396.8, CERV], [D, 396.2]]);
  // parter: bosáž, dva velké výkladce s vínovými rámy, vchod uprostřed, tmavý sokl
  K.box(G, 0, L, -0.12, 0, DNO, 381.0, '#cf8460'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.75, '#4a4644'); K.pasy(G, A, B, z0 + 0.75, 380.4, 0.5, '#b56f50', { od: 0.14 });
  vyklad(G, 3.4, 4.6, '#6e2f29', 380.2); vyklad(G, L - 3.4, 4.6, '#6e2f29', 380.2); vchod(G, L / 2, 1.4, '#3c2b27');
  const Z = G.sub(0, -0.6);
  for (const u of [2.3, L - 2.3]) {
    for (const d of [-0.72, 0.72]) { okno(G, u + d, RADY[0], 0.95); okno(Z, u + d, RADY[1], 0.95); okno(G, u + d, RADY[2], 0.95); }
    // arkýř 2. patra na sochách
    K.box(G, u - 1.75, u + 1.75, -0.6, 0, 385.6, 389.4, ZED, { dno: true, top: PLECH }); K.box(G, u - 1.9, u + 1.9, -0.75, 0, 385.4, 385.8, ST, { dno: true }); K.box(G, u - 1.9, u + 1.9, -0.75, 0, 389.3, 389.6, ST, { dno: true, top: VIK });
    for (const d of [-1.55, 1.55]) { K.box(G, u + d - 0.2, u + d + 0.2, -0.45, 0, 381.4, 382.5, ST); K.socha(G, u + d, -0.28, 382.5, 2.5, '#e9b89c'); K.box(G, u + d - 0.25, u + d + 0.25, -0.55, 0, 384.95, 385.4, ST); }
    nad(Z, u, 1.5, 388.85, 'rov'); nad(G, u, 1.45, 392.5, 'pul');
    vikyr(G, u, 2.5, 2.0, { typ: 'troj', w: 1.2, d: 2.2 });
    // nízká červená kopulka s plošinkou
    const V = G.sub(u, 2.9), pr = [[1.75, 396.3], [1.72, 397.3], [1.5, 398.2], [1.1, 398.9], [0.8, 399.15]];
    for (let i = 0; i < 4; i++) K.jehlan(V, 0, 0, pr[i][0] * 1.35, pr[i + 1][0] * 1.35, pr[i][1], pr[i + 1][1], 8, KOP, { rot: Math.PI / 8 });
    K.jehlan(V, 0, 0, 1.1, 1.35, 399.15, 399.4, 8, VIK, { vicko: true, rot: Math.PI / 8 });
  }
  for (const u of [5.5, L / 2, L - 5.5]) {
    const b = u === L / 2; okno(G, u, RADY[0], 1.05); okno(G, u, b ? [385.9, 388.6] : RADY[1], 1.05); okno(G, u, RADY[2], 1.05);
    nad(G, u, 0.85, 385.1, 'rov'); nad(G, u, 0.9, 388.95, 'troj'); nad(G, u, 0.8, 392.5, 'rov'); vikyr(G, u, 1.3, 1.75, { typ: 'troj' });
  }
  oblyBalkon(G, L / 2, 1.35, 385.9, ST, true); for (let i = 0; i < 7; i++) { const a = Math.PI + Math.PI * (i + 0.5) / 7; K.jehlan(G, L / 2 + Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0.26, 0.12, 386.75, 387.15, 5, i % 2 ? '#a8464a' : '#6d8a4e', { buf: 'X', vicko: true }); }
  K.pilastry(G, A, B, [0.3, 4.3, L - 4.3, L - 0.3], 0.4, 0.14, 389.7, 393.3, ST); rimsy(G, 0, L, [381.0, 389.4], ST);
  dvur([L, D], [0, D], 5); komin(0.8, 7.8, 0.8, 1.6, 399.4); komin(L - 0.8, 8.0, 0.8, 1.8, 399.5); komin(5.2, 8.6, 1.2, 0.7, 399.2);
}
