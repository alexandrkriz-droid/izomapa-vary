// nábřeží Jana Palacha 926 (poloha; na domě je tabulka 938): světle zelený dům s bílým štukem, dva půlkruhové balkony a velká tmavá věž
// se zaskleným jehlancem nad mansardou. Podle Commons 041, 046, 055, 059, 158, orta a laseru (římsa ~394,4, přední pás 396,6 m n. m.); výška věže odhad ze 059.
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 386.0, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(859.84, 1767.07), O1 = w(867.32, 1753.63), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 15.2, E = 394.4, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#a3c3a3', ST = '#e0eadc', STIN = '#86a888', BILA = '#f4f5ee', SKLO = '#46525e', PLECH = '#5c625f', VIK = '#4d5354', STITY = '#cfd4c8', TMAVA = '#4b4f4f', SEDA = '#6b706e', VEZ = '#403d3b';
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
  K.hranol(G, K.pudorys(0, G), DNO, E, ZED, { vicko: false }); K.box(G, 0, L, D - 0.3, D, E - 0.1, 396.4, ZED);
  strecha([[0.1, E, TMAVA], [0.95, 396.6, SEDA], [5.6, 396.9, TMAVA], [8.2, 398.4, TMAVA], [11.2, 396.8, SEDA], [D, 396.4]]);
  // parter: zelená bosáž, vchod se schůdky vlevo
  K.box(G, 0, L, -0.12, 0, DNO, 381.2, '#93b594'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.6, '#4e5552'); K.pasy(G, A, B, z0 + 0.6, 381.0, 0.5, '#7f9f82', { od: 0.14 });
  vchod(G, 1.9, 1.3, '#4a332c'); for (const u of [5.0, 9.4, 13.2]) vyklad(G, u, 2.4, '#3c4744', 380.3);
  for (const u of [1.7, 3.6, 6.0, 9.4, 11.8, 13.7]) {
    const b = u === 6.0 || u === 9.4;
    okno(G, u, RADY[0], 1.05); okno(G, u, b ? [386.1, 389.0] : RADY[1], 1.05); okno(G, u, RADY[2], 1.05);
    nad(G, u, 0.85, 385.45, 'vlna'); nad(G, u, 0.85, 389.3, b ? 'pul' : 'vlna'); nad(G, u, 0.75, 393.0, 'rov'); if (b) oblyBalkon(G, u, 1.45, 386.1, '#6f9478', false);
  }
  for (const u of [1.9, 4.2, 6.5, 8.9, 11.2, 13.5]) vikyr(G, u, 1.35, 1.8);
  K.pilastry(G, A, B, [0.35, 4.8, 7.7, 10.6, L - 0.35], 0.45, 0.16, 381.7, 393.7, ST); rimsy(G, 0, L, [381.2, 389.75]);
  // věž: prohnutý komolý jehlan, vyložená římsa a nízký zasklený jehlan s mříží
  const V = G.sub(6.2, 5.2), pr = [[3.6, 396.6], [3.15, 397.7], [2.85, 398.9], [2.75, 400.1]], a = 3.25, k = Math.SQRT2, ROHY = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (let i = 0; i < 3; i++) K.jehlan(V, 0, 0, pr[i][0] * k, pr[i + 1][0] * k, pr[i][1], pr[i + 1][1], 4, VEZ);
  for (const [x, y] of ROHY) for (let i = 0; i < 3; i++) K.tram(V, [x * pr[i][0], y * pr[i][0], pr[i][1]], [x * pr[i + 1][0], y * pr[i + 1][0], pr[i + 1][1]], 0.22, 0.22, '#5f5b57');
  K.jehlan(V, 0, 0, 2.75 * k, a * k, 400.1, 400.5, 4, '#5a5752'); K.box(V, -a, a, -a, a, 400.5, 400.85, '#66635d', { top: '#575c5a' });
  K.jehlan(V, 0, 0, 2.3 * k, 0, 400.85, 402.0, 4, '#5f7f80', { buf: 'X' });
  for (const [x, y] of [...ROHY, [1, 0], [-1, 0], [0, 1], [0, -1]]) K.tram(V, [x * 2.3, y * 2.3, 400.9], [0, 0, 402.03], 0.12, 0.12, '#c3cdc9');
  for (const [x0, y0, x1, y1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) for (const m of [2.3, 1.2]) K.tram(V, [x0 * m, y0 * m, 402.03 - m * 0.5], [x1 * m, y1 * m, 402.03 - m * 0.5], 0.12, 0.12, '#c3cdc9');
  // střešní světlíky vzadu, komíny
  for (const s of [3.0, 11.6]) K.quad('X', G, [s - 1.3, 9.0, 398.1], [s + 1.3, 9.0, 398.1], [s + 1.3, 10.8, 397.15], [s - 1.3, 10.8, 397.15], '#9fb0b8');
  dvur([L, D], [0, D], 5); komin(L - 0.8, 9.0, 0.9, 1.6, 400.1); komin(0.8, 10.6, 0.8, 1.6, 399.5);
}
