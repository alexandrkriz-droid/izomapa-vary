// Petřín 681, řadový dům o třech podlažích s mansardou, v řadě mezi nízkými domy 679 (JZ) a 687 (SV).
// Průčelí do ulice (SZ) je přesně podle fotky majitele z ulice (1. 1. 2027): světle žlutá omítka, bílé šambrány a římsy, tmavě šedý
// sokl, v přízemí okno, hnědé dveře a dvě okna, dvě patra po čtyřech osách, dvojitý kordon s bílým pásem, zelený kovový balkon
// ve 2. patře na konzolách, vínová mansarda s bílým dvouosým štítovým vikýřem a dvěma menšími s obloukovou stříškou.
// Holé štíty nad oběma sousedy s komíny: fotka majitele (SV) a Commons 184 (JZ). Střecha: ortofoto a mračno DMP 1G (hřeben 447,1,
// zlom mansardy 445,1, zadní okap 444,3, přístavek 443,6 m n. m., ulice 431,2). Dvorní strana je odhad.
export default function (M, K) {
  const O = [1785.43, 968.65], Q = [1776.89, 965.85], REAL = 431.2, Z = 35.9;
  // ---------- společné pomůcky (rámec G: s podél průčelí zleva doprava při pohledu zvenku, t dovnitř, h nad úrovní ulice)
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const ANG = Math.atan2(Q[1] - O[1], Q[0] - O[0]), L = Math.hypot(Q[0] - O[0], Q[1] - O[1]);
  const G = K.svet.sub(O[0] - OX, O[1] - OY, ANG, Z - M.g), DNO = Math.min(K.dno - (Z - M.g), -0.5) - 0.6;
  const H = (a) => a - REAL;                                         // absolutní výška z laseru -> výška v rámci
  const P = K.zjednodus(K.ccw(K.doRamu(G, M.budovy[0].p)), 0.35).map(([s, t]) => [Math.abs(s) < 0.3 ? 0 : Math.abs(s - L) < 0.3 ? L : s, Math.abs(t) < 0.3 ? 0 : t]);
  const stena = (A, B) => G.sub(A[0], A[1], Math.atan2(B[1] - A[1], B[0] - A[0]));   // rámec zdi, ven je -t
  const okna = (A, B, poz, sirka, rady, o = {}) => K.okna(G, A, B, { pozice: poz, pocet: poz.length, sirka, rady, sklo: '#3b4552', ram: '#f1ece1', ramS: 0.13, parapet: true, pricle: '#f1ece1', od: 0.12, ...o });
  const tasky = (F, a, b) => [1, F.P(0, 0, a)[1], F.P(0, 0, b)[1], 0];
  // střecha / štít z příčného profilu [[t, h], ...] vytažená podél s0..s1; stit = [barva na s0, barva na s1] (null = bez)
  const profilStrecha = (F, s0, s1, prof, col, stit = [null, null], pr = 0) => {
    const hs = prof.map((q) => q[1]), lo = Math.min(...hs), aw = tasky(F, Math.max(...hs), lo), n = prof.length;
    for (let i = 0; i + 1 < n; i++) K.quad('R', F, [s0 - pr, ...prof[i]], [s1 + pr, ...prof[i]], [s1 + pr, ...prof[i + 1]], [s0 - pr, ...prof[i + 1]], Array.isArray(col[0]) || (Array.isArray(col) && typeof col[0] === 'string') ? col[i] : col, aw);
    [s0, s1].forEach((s, k) => { if (!stit[k]) return; for (let i = 0; i + 1 < n; i++) { const [a, ha] = prof[i], [b, hb] = prof[i + 1], d = 0.1; K.quad('X', F, [s, a, lo - 0.2], [s, b, lo - 0.2], [s, b, hb - d], [s, a, ha - d], stit[k]); } });
  };
  // vikýř v rámci zdi F: čelo v t0, šířka w, hloubka d, spodek h, výška čela v; typ 'sedlo' | 'oblouk' | 'pult'
  const vikyr = (F, u, t0, w, d, h, v, zed, stre, o = {}) => {
    K.box(F, u - w / 2, u + w / 2, t0, t0 + d, h, h + v, zed, { top: stre });
    if (o.typ === 'oblouk') {
      const p = [[0, h + v]]; for (let i = 0; i <= 8; i++) p.push([w * (1 - i / 8) - 0, h + v + Math.sin(Math.PI * i / 8) * (o.vv ?? 0.35)]);
      const q = p.slice(1).reverse();
      for (let i = 0; i + 1 < q.length; i++) K.quad('R', F, [u - w / 2 + q[i][0], t0 - 0.15, q[i][1] + 0.05], [u - w / 2 + q[i + 1][0], t0 - 0.15, q[i + 1][1] + 0.05], [u - w / 2 + q[i + 1][0], t0 + d, q[i + 1][1] + 0.05], [u - w / 2 + q[i][0], t0 + d, q[i][1] + 0.05], stre);
      K.profil(F, [u - w / 2, t0], [u + w / 2, t0], q, 0.08, zed);
    } else if (o.typ === 'pult') K.quad('R', F, [u - w / 2 - 0.15, t0 - 0.2, h + v + 0.03], [u + w / 2 + 0.15, t0 - 0.2, h + v + 0.03], [u + w / 2 + 0.15, t0 + d, h + v + (o.vv ?? 0.4)], [u - w / 2 - 0.15, t0 + d, h + v + (o.vv ?? 0.4)], stre);
    else K.sedlo(F, u - w / 2, u + w / 2, t0 - 0.05, t0 + d, h + v, o.vv ?? w * 0.35, stre, { osa: 't', presah: 0.12, stit: zed, tasky: false });
    const n = o.n ?? 1, ow = o.okno ?? w * 0.6, poz = Array.from({ length: n }, (_, i) => w * (i + 0.5) / n);
    K.okna(F, [u - w / 2, t0], [u + w / 2, t0], { pozice: poz, pocet: n, sirka: ow, rady: [[h + (o.dole ?? 0.35), h + v - 0.15]], sklo: '#3b4552', ram: o.ram === undefined ? '#f1ece1' : o.ram, ramS: 0.08, parapet: false, pricle: o.pricle ?? '#f1ece1' });
  };
  const komin = (s, t, w, d, h0, h1, col) => { K.box(G, s - w / 2, s + w / 2, t - d / 2, t + d / 2, h0, h1, col); K.box(G, s - w / 2 - 0.08, s + w / 2 + 0.08, t - d / 2 - 0.08, t + d / 2 + 0.08, h1, h1 + 0.15, K.sv(col, 0.8)); };

  const ZED = '#eadfb0', BILA = '#f5f2ea', SOKL = '#54565a', STITZ = '#bda68b', CIHLA = '#a9715a', STRECHA = '#7b3a36', MANS = '#4f2c30', ZELEN = '#1f6b57', DREVO = '#6a4130';
  const D = 10.7, E = 11.4, ZLOM = 13.9, HR = 15.9, EZ = 13.1;
  // ===== hmota
  const HL = [[0, 0], [L, 0], [L, D], [0, D]], PR = [[0.9, D], [5.3, D], [5.3, 15.05], [0.9, 15.05]];
  K.hranol(G, HL, DNO, E, ZED, { vicko: false });
  const PROF = [[0, E], [0.95, ZLOM], [5.2, HR], [D, EZ]];
  profilStrecha(G, 0, L, PROF, [MANS, STRECHA, STRECHA], [STITZ, STITZ]);
  for (const s of [-0.02, L + 0.02]) {                                // boční štíty: neomítnuté, nahoře obnažené cihly
    K.quad('X', G, [s, 0, 4], [s, D, 4], [s, D, E], [s, 0, E], STITZ);
    for (const [t, h, w, v] of [[1.3, 13.0, 0.5, 0.9], [2.1, 13.7, 0.7, 0.5], [5.0, 14.4, 1.0, 0.6], [3.4, 11.2, 0.5, 0.5], [7.4, 12.6, 0.8, 0.5]]) K.quad('X', G, [s + (s < 1 ? -0.03 : 0.03), t, h], [s + (s < 1 ? -0.03 : 0.03), t + w, h], [s + (s < 1 ? -0.03 : 0.03), t + w * 0.8, h + v], [s + (s < 1 ? -0.03 : 0.03), t + 0.1, h + v], CIHLA);
  }
  for (const s of [0.1, L - 0.1]) for (let i = 0; i < 3; i++) K.tram(G, [s, PROF[i][0], PROF[i][1] + 0.05], [s, PROF[i + 1][0], PROF[i + 1][1] + 0.05], 0.3, 0.16, '#8d9aa0');   // oplechování štítů
  K.hranol(G, PR, DNO, 12.3, ZED, { vicko: false });                  // dvorní přístavek pod prodlouženou střechou
  profilStrecha(G, 0.9, 5.3, [[D - 0.05, EZ], [13.2, 12.75], [15.25, 12.3]], [STRECHA, '#5d6064'], [ZED, ZED], 0.15);
  // ===== průčelí do ulice
  const A = [0, 0], B = [L, 0], X1 = 1.45, X2 = 3.45, X3 = 5.35, X4 = 7.35;
  const pas = (s0, s1, h0, h1, k, col = BILA) => K.box(G, s0, s1, -k, 0, h0, h1, col);
  pas(0, L, DNO, 1.0, 0.06, SOKL);
  pas(0.06, L - 0.06, 4.45, 4.62, 0.16); pas(0, L, 4.62, 4.75, 0.26); // dolní kordon
  pas(1.25, L - 1.2, 4.75, 5.35, 0.05);                               // bílý pás mezi kordony
  pas(0, L, 5.35, 5.5, 0.22);
  pas(0, L, 10.35, 10.47, 0.14); pas(0, L, 10.47, 11.0, 0.05);        // vlys
  pas(0, L, 11.0, 11.2, 0.28); pas(-0.05, L + 0.05, 11.2, E + 0.05, 0.5);   // hlavní římsa
  const OK = { sklo: '#3b4552', ram: BILA, ramS: 0.2, pricle: BILA };
  okna(A, B, [1.45, 5.65, 7.65], 1.1, [[1.75, 3.55]], { ...OK, od: 0.03 });
  pas(2.8, 4.2, 0, 3.75, 0.05);                                       // portál
  K.dvere(G, A, B, 3.5, 1.05, 2.75, { barva: '#7a3b25', ram: BILA, ramS: 0.08, od: 0.07, h0: 0.35 });
  okna(A, B, [3.5], 1.05, [[2.85, 3.5]], { ram: null, parapet: false, pricle: null, od: 0.07 });
  K.box(G, 2.85, 4.15, -0.55, 0, DNO, 0.18, '#8a8680'); K.box(G, 2.9, 4.1, -0.28, 0, DNO, 0.35, '#8a8680');
  for (const x of [X1, X2, X3, X4]) pas(x - 0.8, x + 0.8, 5.5, 7.85, 0.05);   // bílé osové rámy
  for (const x of [X1, X4]) {
    pas(x - 0.9, x + 0.9, 7.85, 8.0, 0.24);                           // nadokenní římsa 1. patra
    pas(x - 0.75, x + 0.75, 8.0, 9.9, 0.05); pas(x - 0.5, x + 0.5, 10.02, 10.25, 0.05);
  }
  for (const x of [X2, X3]) { pas(x - 0.75, x + 0.75, 8.0, 10.1, 0.05); pas(x - 0.14, x + 0.14, 9.95, 10.3, 0.14); }
  okna(A, B, [X1, X2, X3, X4], 1.0, [[5.55, 7.3]], { ...OK, ram: null, parapet: false, od: 0.07 });
  okna(A, B, [X1, X4], 1.0, [[8.55, 9.85]], { ...OK, ram: null, od: 0.07 });
  okna(A, B, [X2, X3], 1.0, [[8.1, 9.85]], { ...OK, ram: null, parapet: false, od: 0.07 });
  // zelený balkon přes 2. a 3. osu až ke 4., dřevěná podlaha, příhradové konzoly
  const b0 = 2.5, b1 = 7.2, BH = 8.0, BD = 1.25;
  K.box(G, b0, b1, -BD, 0, BH - 0.1, BH, DREVO, { dno: true });
  K.box(G, b0, b1, -BD - 0.05, -BD, BH - 0.18, BH + 0.04, ZELEN);
  for (const s of [b0 + 0.1, 4.3, 5.0, b1 - 0.1]) { K.tram(G, [s, -0.03, 6.75], [s, -BD + 0.1, BH - 0.15], 0.12, 0.12, ZELEN); K.tram(G, [s, -0.05, 6.7], [s, -0.05, BH - 0.1], 0.12, 0.1, ZELEN); K.tram(G, [s, 0, BH - 0.18], [s, -BD, BH - 0.18], 0.12, 0.14, ZELEN); }
  K.box(G, b0, b1, -BD, -BD + 0.07, BH + 1.0, BH + 1.08, ZELEN);
  for (const s of [b0, b1 - 0.07]) K.box(G, s, s + 0.07, -BD, 0, BH + 1.0, BH + 1.08, ZELEN);
  for (let s = b0; s <= b1 + 0.01; s += (b1 - b0) / 16) K.box(G, s - 0.03, s + 0.03, -BD, -BD + 0.05, BH, BH + 1.0, ZELEN);
  for (const s of [b0, b1]) for (const t of [-0.9, -0.55, -0.2]) K.box(G, s - 0.03, s + 0.03, t, t + 0.05, BH, BH + 1.0, ZELEN);
  // vikýře: uprostřed dvouosý štít s trojúhelným frontonem a volutami, po stranách dva s obloukovou stříškou
  const c0 = 2.55, c1 = 6.25, cm = (c0 + c1) / 2;
  K.box(G, c0, c1, 0.05, 3.6, E, 14.25, BILA, { top: STRECHA });
  K.box(G, c0 - 0.12, c1 + 0.12, -0.12, 0.3, 13.85, 14.05, BILA); K.box(G, c0 - 0.2, c1 + 0.2, -0.2, 0.3, 14.2, 14.4, BILA);
  K.sedlo(G, c0 - 0.1, c1 + 0.1, 0.0, 4.4, 14.4, 1.05, STRECHA, { osa: 't', presah: 0.1, stit: BILA, tasky: false });
  K.lem(G, [c0 - 0.2, 0], [c1 + 0.2, 0], [[0, 14.4], [cm - c0 + 0.2, 15.5], [c1 - c0 + 0.4, 14.4]], BILA, 0.16, 0.5, -0.25);
  okna([c0, 0.05], [c1, 0.05], [1.1, c1 - c0 - 1.1], 0.85, [[11.9, 13.45]], { ...OK, ramS: 0.12 });
  for (const [s, k] of [[c0, -1], [c1, 1]]) { const p = [[s, 0.05, E], [s + k * 0.75, 0.05, E], [s + k * 0.68, 0.05, E + 0.4], [s + k * 0.3, 0.05, E + 0.6], [s, 0.05, E + 1.25]]; for (let i = 1; i < 4; i++) K.tri('X', G, p[0], p[i], p[i + 1], BILA); }
  const F0 = stena(A, B);
  for (const u of [1.2, L - 1.25]) { vikyr(F0, u, 0.1, 1.3, 2.2, E, 2.15, BILA, '#8d9aa0', { typ: 'oblouk', okno: 0.78, dole: 0.45, vv: 0.32 }); K.box(G, u - 0.75, u + 0.75, 0, 0.3, E + 2.05, E + 2.2, BILA); }
  K.box(G, 0.08, 0.2, -0.16, -0.04, 0, 11.1, '#efe6c4');              // svod
  // ===== dvůr (odhad): pravidelná okna, terasa vedle přístavku
  const ZR = [[3.9, 5.5], [7.0, 8.6], [10.0, 11.6]];
  okna([L, D], [5.3, D], [1.0, 2.7], 1.0, ZR); 
  okna([5.3, 15.05], [0.9, 15.05], [1.2, 3.2], 1.0, ZR, { vynech: [] });
  okna([5.3, D], [5.3, 15.05], [2.2], 0.9, ZR);
  K.hranol(G, [[5.35, D], [L - 0.05, D], [L - 0.05, 14.4], [5.35, 14.4]], DNO, 3.5, '#cfc6b2', { vicko: '#d8d0c0' });
  // ===== komíny a střešní okna
  komin(0.3, 6.6, 0.55, 1.1, 14.6, 17.0, '#b9a892');                   // na SV štítu (fotka majitele)
  komin(L - 0.3, 6.1, 0.55, 1.3, 14.4, 17.2, '#c9b598');               // na JZ štítu (184)
  komin(3.4, 7.2, 1.0, 0.6, 14.2, 16.5, '#a8988a');
  for (const [s, t] of [[7.0, 8.6], [2.6, 8.4]]) { const h = HR - (t - 5.2) * (HR - EZ) / (D - 5.2) + 0.08; K.quad('X', G, [s - 0.35, t - 0.5, h + 0.25], [s + 0.35, t - 0.5, h + 0.25], [s + 0.35, t + 0.5, h - 0.25], [s - 0.35, t + 0.5, h - 0.25], '#c5ced4'); }
  K.box(G, 6.3, 6.34, 5.2, 5.24, HR, HR + 1.4, '#55585c'); K.box(G, 5.9, 6.75, 5.2, 5.24, HR + 1.15, HR + 1.2, '#55585c');   // anténa
}
