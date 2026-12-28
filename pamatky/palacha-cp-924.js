// nábřeží Jana Palacha 924: krémově žlutý neobarokní dům, v krajních polích oblouková okna a černé kované balkonky, celá střecha červená.
// Podle Commons 008, 009, 055, 059, orta a laseru (římsa ~394,5, zlom 396,8, hřeben 399,2 m n. m.); levý krajní vikýř zrcadlově (odhad).
export default function (M, K) {
  // rámec G: s podél průčelí od severu k jihu, t dovnitř domu, h v m n. m. laseru (mapa = h − C; terén mapy je vyhlazený, C po řadě plynule navazuje od 921 k severu)
  const C = 385.4, OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y, w = (x, y) => [x - OX, y - OY];
  const O = w(872.37, 1744.23), O1 = w(879.88, 1730.05), G = K.ramec(O[0], O[1], -C, Math.atan2(O1[1] - O[1], O1[0] - O[0]));
  const L = Math.hypot(O1[0] - O[0], O1[1] - O[1]), D = 15.1, E = 394.5, A = [0, 0], B = [L, 0], DNO = K.dno + M.g + C;
  const z0 = Math.max(...[0.1, 0.5, 0.9].map((k) => K.vyskaF(G, L * k, -1)));   // chodník před domem
  const ZED = '#e6d690', ST = '#f1e6b4', STIN = '#cdbb77', BILA = '#f6f2e6', SKLO = '#46525e', PLECH = '#5a4a42', VIK = '#8e4538', STITY = '#d8d0b8', CERV = '#b14c3a', HNEDA = '#6d4430';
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
  // balkon s kovaným zábradlím na konzolách (w šířka, k vyložení)
  const balkon = (Z, u, w, h, k, zab, krok = 0.3) => {
    K.box(Z, u - w / 2, u + w / 2, -k, 0, h - 0.28, h, ST, { dno: true }); for (const q of [-1, 1]) K.box(Z, u + q * w * 0.36 - 0.14, u + q * w * 0.36 + 0.14, -k * 0.7, 0, h - 0.85, h - 0.28, STIN, { dno: true });
    const b = (a, c) => { K.tram(Z, [...a, h + 0.9], [...c, h + 0.9], 0.09, 0.09, zab); const l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(l / krok)); for (let i = 0; i <= n; i++) K.tram(Z, [a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n, h], [a[0] + (c[0] - a[0]) * i / n, a[1] + (c[1] - a[1]) * i / n, h + 0.9], 0.06, 0.06, zab); };
    const y = -k + 0.06, x = w / 2 - 0.06; b([u - x, y], [u + x, y]); b([u - x, 0], [u - x, y]); b([u + x, y], [u + x, 0]);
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
  strecha([[0.1, E, VIK], [0.95, 396.8, CERV], [4.6, 397.4, CERV], [7.4, 399.2, '#a24434'], [11.0, 397.0, CERV], [D, 396.5]]);
  // parter: velké výkladce s hnědými rámy, hnědočervený pás, tmavý kamenný sokl
  K.box(G, 0, L, -0.1, 0, DNO, 381.2, '#e2d49a'); K.box(G, 0, L, -0.18, 0, DNO, z0 + 0.65, '#4b4442');
  vyklad(G, 2.3, 2.8, HNEDA, 380.1); vyklad(G, 5.9, 2.2, HNEDA, 380.1); vyklad(G, L - 2.3, 2.8, HNEDA, 380.1); vchod(G, 8.7, 1.3, '#4a332c'); vyklad(G, 11.0, 1.2, HNEDA, 380.1);
  K.box(G, 0.6, 7.6, -0.2, 0, 380.35, 381.05, '#83432f'); K.box(G, L - 3.9, L - 0.7, -0.2, 0, 380.35, 381.05, '#83432f');
  const Z = G.sub(0, -0.2);
  for (const s of [0, L - 4.2]) K.box(G, s, s + 4.2, -0.2, 0, 381.4, E, ZED);
  for (const u of [2.2, L - 2.2]) {
    okno(Z, u, [382.6, 384.6], 1.5, { oblouk: 'pul' }); okno(Z, u, [386.1, 388.4], 1.5, { oblouk: 'pul' }); okno(Z, u, RADY[2], 1.5);
    nad(Z, u, 1.25, 385.55, 'rov'); nad(Z, u, 1.35, 389.35, 'vlna'); nad(Z, u, 1.05, 393.0, 'rov'); balkon(Z, u, 2.5, 386.1, 0.75, '#2f2f31');
    K.pilastry(Z, A, B, [u - 1.75, u + 1.75], 0.45, 0.14, 381.7, 393.7, ST);
    // velký vikýř s oválným oknem pod obloukem
    vikyr(Z, u, 2.9, 2.1, { slepy: true });
    for (const [r, c, o] of [[1.0, ST, 0.09], [0.74, SKLO, 0.13]]) K.profil(Z, [u - 1.2, 0.05], [u + 1.2, 0.05], Array.from({ length: 14 }, (_, i) => [1.2 + Math.cos(i / 7 * Math.PI) * r * 0.78, E + 1.45 + Math.sin(i / 7 * Math.PI) * r]), 0.02, c, { od: o });
  }
  for (const u of [5.6, 7.2, 8.8, 10.4]) {
    RADY.forEach((r) => okno(G, u, r, 0.95)); nad(G, u, 0.76, 385.45, 'vlna'); nad(G, u, 0.76, 389.3, 'troj'); nad(G, u, 0.62, 393.0, 'rov'); vikyr(G, u, 1.1, 1.55, { obl: 'pul', w: 0.6 });
  }
  rimsy(G, 0, L, [381.2, 389.8]); for (const s of [0, L - 4.2]) rimsy(Z, s, s + 4.2, [381.2, 389.8]); K.box(G, 0, L, -0.95, 0.2, E - 0.06, E + 0.12, '#5b463c', { dno: true });
  dvur([L, D], [0, D], 5); komin(0.8, 8.9, 0.8, 1.6, 400.0); komin(2.2, 10.0, 1.3, 0.7, 399.6); komin(3.9, 10.6, 1.3, 0.7, 399.3); komin(L - 0.9, 8.6, 0.9, 1.4, 400.0);
}
