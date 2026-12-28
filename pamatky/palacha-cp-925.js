// nábřeží Jana Palacha 925: úzký okrově žlutý dům, tři osy s vínovými svislými pásy mezi okny a tři velké světlé vikýře.
// Podle Commons 055, 008, 059, orta (střecha světlý plech, hřeben břidlicově šedý) a laseru (římsa ~394,5, hřeben 399,4 m n. m.).
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 385.7, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(867.32, 1753.63), O1 = w(872.37, 1744.23), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 15.1, E = 394.5, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#e0bf78', ST = '#f0e0b0', STIN = '#c9a865', BILA = '#f6f2e6', SKLO = '#46525e', PLECH = '#8d8f90', VIK = '#8f959b', STITY = '#d8d0b8', SEDA = '#a4aab0', BRID = '#666c74', VINA = '#94534f';
  const RADY = [[382.9, 385.1], [386.8, 389.0], [390.6, 392.7]];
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
  K.hranol(G, K.pudorys(0, G), DNO, E, ZED, { vicko: false }); K.box(G, 0, L, D - 0.3, D, E - 0.1, 396.5, ZED);
  strecha([[0.1, E, BRID], [0.95, 396.9, SEDA], [4.6, 397.4, BRID], [7.6, 399.4, BRID], [11.0, 396.9, SEDA], [D, 396.5]]);
  // parter: výkladce s hnědými rámy, vínový pás
  K.box(G, 0, L, -0.1, 0, DNO, 381.2, '#dcb667'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.6, '#4b4442');
  vyklad(G, 2.3, 3.0, '#6d4430', 380.1); vchod(G, 5.35, 1.4, '#4a332c'); vyklad(G, L - 2.3, 3.0, '#6d4430', 380.1); K.box(G, 0.5, L - 0.5, -0.2, 0, 380.35, 381.05, '#7c3d38');
  for (const u of [2.0, L / 2, L - 2.0]) {
    RADY.forEach((r) => okno(G, u, r, 1.2)); nad(G, u, 1.0, 385.45, 'troj'); nad(G, u, 1.0, 389.3, 'troj'); nad(G, u, 0.9, 393.0, 'rov');
    vikyr(G, u, 2.3, 2.4, { n: 2, obl: 'seg', d: 3.4 });
  }
  for (const u of [3.68, L - 3.68]) for (const [h0, h1] of [[382.6, 385.4], [386.5, 389.3], [390.3, 393.2]]) K.box(G, u - 0.42, u + 0.42, -0.07, 0, h0, h1, VINA);
  K.pilastry(G, A, B, [0.3, L - 0.3], 0.5, 0.2, 381.7, 393.7, ST); rimsy(G, 0, L, [381.2, 389.75]);
  dvur([L, D], [0, D], 3); komin(0.9, 8.2, 0.9, 1.8, 400.3); komin(3.0, 9.0, 1.4, 0.8, 400.1); komin(L - 0.7, 9.0, 0.8, 1.4, 400.0);
}
