// nábřeží Jana Palacha 939: zářivě citronově žlutý dům, střední rizalit s velkým trojúhelníkovým štítem, krajní dvojice oken.
// Podle Commons 056, 041, 059 (2015) a orta (dnes přední střecha bílá, lomená do vějíře kolem štítu, zadní šedý plech); laser římsa ~394,1, hřeben 398,9 m n. m.
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 386.4, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(846.05, 1792.95), O1 = w(852.59, 1780.61), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 14.25, E = 394.1, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#e3da62', ST = '#eee88f', STIN = '#c5bb4a', BILA = '#f6f4ea', SKLO = '#46525e', PLECH = '#c9c4b4', VIK = '#ded8c8', STITY = '#d6cfae', BILASTR = '#e4dfd2', SEDA = '#a9acae';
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
  strecha([[0.1, E, BILASTR], [0.95, 396.0, BILASTR], [7.3, 398.9, SEDA], [D, 396.2]]);
  // parter: žluté pilíře, výkladce, vchod se schůdky
  K.box(G, 0, L, -0.1, 0, DNO, 381.0, '#dcd25a'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.6, '#8b8a80');
  vyklad(G, 2.1, 2.6, '#6a4a38', 380.0); vchod(G, 5.0, 1.3, '#5a4636'); vyklad(G, 7.8, 2.2, '#6a4a38', 380.0); vyklad(G, L - 2.1, 2.6, '#6a4a38', 380.0);
  const s0 = 4.3, s1 = L - 4.3, m = L / 2, Z = G.sub(0, -0.35);
  K.box(G, s0, s1, -0.35, 0, 381.0, E, ZED);
  for (const u of [1.45, 2.85, L - 2.85, L - 1.45]) RADY.forEach((r) => okno(G, u, r, 0.95));
  for (const u of [2.15, L - 2.15]) { nad(G, u, 1.4, 385.1, 'rov'); nad(G, u, 1.4, 388.95, 'troj'); nad(G, u, 1.35, 392.5, 'rov'); vikyr(G, u, 2.4, 1.6, { typ: 'rov', n: 2 }); }
  for (const u of [m - 1.4, m + 1.4]) { RADY.forEach((r) => okno(Z, u, r, 1.05)); nad(Z, u, 0.85, 385.1, 'pul'); nad(Z, u, 0.85, 388.95, 'rov'); }
  K.pilastry(Z, A, B, [s0 + 0.3, m, s1 - 0.3], 0.5, 0.16, 381.5, 393.3, ST); K.pilastry(G, A, B, [0.3, L - 0.3], 0.45, 0.14, 381.5, 393.3, ST);
  rimsy(G, 0, L, [381.0, 389.4], ZED); rimsy(Z, s0, s1, [381.0, 389.4], ZED);
  // střední štít: žlutá zeď s dvěma okny, trojúhelník, za ním sedlo k hřebeni a vějíř hran na bílé střeše
  const W = s1 - s0 - 0.3, v = 1.9, top = E + v + 2.3;
  K.box(G, m - W / 2, m + W / 2, 0, 3.5, E, E + v, ZED); K.sedlo(G, m - W / 2, m + W / 2, 0, 7.2, E + v, 2.3, BILASTR, { osa: 't', presah: 0.15, stit: ZED, tasky: false });
  const p = [[0, E], [W, E], [W, E + v], [W / 2, top], [0, E + v]]; K.profil(Z, [m - W / 2, 0.2], [m + W / 2, 0.2], p, 0.15, ZED, { bok: STIN }); K.lem(Z, [m - W / 2, 0.2], [m + W / 2, 0.2], p.slice(2), ST, 0.22, 0.6, -0.05);
  for (const u of [m - 1.1, m + 1.1]) okno(Z.sub(0, 0.05), u, [E + 0.5, E + 1.9], 0.85); K.profil(Z, [m - 0.4, 0.05], [m + 0.4, 0.05], [[0, E + 2.7], [0.8, E + 2.7], [0.4, E + 3.4]], 0.02, '#7d7a48', { od: 0.03 });
  for (const [s, t, h] of [[0.3, 1.0, 396.05], [0.3, 4.4, 397.6], [2.6, 0.95, 396.05], [L - 0.3, 1.0, 396.05], [L - 0.3, 4.4, 397.6], [L - 2.6, 0.95, 396.05]]) K.tram(G, [s, t, h], [m, 7.2, 398.98], 0.14, 0.1, '#aaa392');
  dvur([L, D], [0, D], 4); komin(0.8, 7.8, 0.8, 1.8, 399.8); komin(3.3, 8.8, 1.2, 0.7, 399.5); komin(L - 1.0, 8.0, 0.9, 1.6, 399.8);
}
