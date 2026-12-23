// Divadelní náměstí 2132: v datech jeden půdorys 82 × 32 m, ve skutečnosti souvislá řada čtyř činžovních domů jihozápadně od hotelu
// Central podél ulice k divadlu. Ortofoto ukazuje čtyři oddělené střechy (od SV: červená s obloučkovými vikýři, tmavě šedá,
// červená s kulatou nárožní věžičkou do zadní uličky, tmavě šedá s vikýři); laser DMP 1G má vršky ~411–414 m n. m. (ulice ~382 m),
// tedy plnou výšku jako Central a soused Divadelní 1036. Nízký medián v podkladu je jen terén svahu za domy.
// Domy (fotky Commons 01, 02, ulice 009/010): 1) žlutý, 8 os, oranžový parter s výlohami, 5 pater s bílými šambránami, 4 vikýře
// se segmentovým štítkem v červené střeše; 2) šalvějově zelený, 6 os, dvoupatrový parter „Shopping Center“, balkon, patro
// obloukových oken, 3 vikýře s trojúhelníkovým štítkem; 3) starorůžový s arkýřem, velkými obloukovými okny v parteru a kulatou
// věžičkou na zadním nároží; 4) JZ konec bez fotky – odhad podle sousedů (světle šedobéžový, tmavá střecha s vikýři).
// Každý dům má vlastní rámec G: s podél ulice od SV hranice k JZ, t dovnitř bloku, h nad chodníkem před jeho průčelím.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const orez = (P, a, b, c) => {                                   // ponech a·x + b·y <= c
    const out = [], f = (q) => a * q[0] + b * q[1] - c;
    for (let i = 0; i < P.length; i++) {
      const A = P[i], B = P[(i + 1) % P.length], fa = f(A), fb = f(B);
      if (fa <= 0) out.push(A);
      if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) { const k = fa / (fa - fb); out.push([A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]); }
    }
    return out;
  };
  const PW = K.ccw(M.budovy[0].p);                                  // místní xy
  // body uliční čáry (json) a hranice domů
  const Q = [[1466.33, 766.16], [1448.35, 746.43], [1436.34, 736.0], [1427.12, 727.97], [1409.83, 716.81]].map((p) => w(...p));
  const dir = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  const D = Q.slice(0, -1).map((q, i) => dir(q, Q[i + 1]));
  const rez = (i) => { if (i === 0 || i === Q.length - 1) return null; const n = dir([0, 0], [D[i - 1][0] + D[i][0], D[i - 1][1] + D[i][1]]); return { n, c: n[0] * Q[i][0] + n[1] * Q[i][1] }; };

  const SKLO = '#3a4552', SKLO2 = '#2c343e', BILA = '#f3efe6', TASKY = '#a5543a', BRID = '#4d545d', PLOCHA = '#85878a';
  const DOMY = [
    { E: 21.4, EP: 5.0, osy: 8, zed: '#ece2a8', parter: '#d08a5a', strecha: TASKY, vik: 4, vikT: 'seg', ramy: BILA, hl: 1.2 },
    { E: 22.6, EP: 7.4, osy: 6, zed: '#b9c7a6', parter: '#c9d1bf', strecha: BRID, vik: 3, vikT: 'troj', ramy: BILA, hl: 1.15, shop: true },
    { E: 23.4, EP: 5.4, osy: 4, zed: '#dcaaa4', parter: '#c98f8a', strecha: TASKY, vik: 2, vikT: 'seg', ramy: '#f1e3df', hl: 1.3, arkyr: true },
    { E: 21.8, EP: 4.6, osy: 6, zed: '#ddd5c4', parter: '#a8a092', strecha: BRID, vik: 4, vikT: 'seg', ramy: BILA, hl: 1.15 },
  ];
  const TF = 12.0;                                                   // hloubka předního traktu se šikmou střechou

  // obecná valba nad libovolným (skoro konvexním) polygonem: odsazená vrstva + plochý vršek
  const valbaP = (F, P, h, d, v, col) => {
    const A = K.ccw(P), I = K.odsad(A, -d), aw = [1, F.P(0, 0, h + v)[1], F.P(0, 0, h)[1], 0];
    for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length; K.quad('R', F, [...A[i], h], [...A[j], h], [...I[j], h + v], [...I[i], h + v], col, aw); }
    K.deska(F, I, h + v, K.sv(col, 0.92), { buf: 'R' });
  };

  for (let i = 0; i < 4; i++) {
    const o = DOMY[i], A0 = Q[i], B0 = Q[i + 1], ang = Math.atan2(B0[1] - A0[1], B0[0] - A0[0]), L = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]);
    let PI = PW; const r0 = rez(i), r1 = rez(i + 1);
    if (r0) PI = orez(PI, -r0.n[0], -r0.n[1], -r0.c);
    if (r1) PI = orez(PI, r1.n[0], r1.n[1], r1.c);
    if (PI.length < 3) continue;
    const ul = (k) => K.vyska(A0[0] + Math.cos(ang) * k + Math.sin(ang) * 1.5, A0[1] + Math.sin(ang) * k - Math.cos(ang) * 1.5);
    const zs = Math.min(0, Math.min(ul(1), ul(L / 2), ul(L - 1)) - M.g), G = K.svet.sub(A0[0], A0[1], ang, zs), DNO = Math.min(K.dno - zs, -0.5);
    const P = K.zjednodus(K.ccw(K.doRamu(G, PI)), 0.35);
    const PRED = orez(P, 0, 1, TF), ZAD = orez(P, 0, -1, -TF), ZT = o.E - 1.2;

    K.hranol(G, P, DNO, 0.5, '#8f8a82', { vicko: false });
    K.hranol(G, PRED, 0.5, o.E, o.zed, { vicko: PLOCHA });
    if (ZAD.length > 2) { K.hranol(G, ZAD, 0.5, ZT, K.sv(o.zed, 0.95), { vicko: false }); valbaP(G, ZAD, ZT, 2.2, 2.0, o.strecha); }
    const PAS = [[0, 0], [L, 0], [L, 1.2], [0, 1.2]];
    K.rimsa(G, PAS, o.E - 0.6, 0.6, 0.5, BILA);
    K.rimsa(G, PAS, o.EP - 0.35, 0.35, 0.15, BILA);
    // střecha předního traktu (podél ulice), sedlo s valbou jen na volném konci
    if (o.strecha === TASKY) K.sedlo(G, 0, L, 0, TF, o.E, 5.0, o.strecha, { presah: 0.35, valba: [0, 0], stit: o.zed });
    else K.mansarda(G, 0, L, 0, TF, o.E, 3.2, 1.4, 1.4, o.strecha, { presah: 0.2 });

    // ===== průčelí
    const A = [0, 0], B = [L, 0], ok = 1.3, sp = (L - 2 * ok) / o.osy, OSY = Array.from({ length: o.osy }, (_, k) => ok + sp * (k + 0.5));
    K.box(G, 0.05, L - 0.05, -0.08, 0, 0.5, o.EP - 0.35, o.parter);
    if (o.shop) {                                                    // dvoupatrový obchodní parter s balkonem a obloukovými okny
      K.okna(G, A, B, { pozice: [L * 0.2, L * 0.5, L * 0.8], pocet: 3, sirka: L * 0.22, rady: [[0.6, 3.2], [3.8, 6.8]], sklo: SKLO2, ram: BILA, ramS: 0.2, parapet: false, sviti: 0.8 });
      K.box(G, 0.4, L - 0.4, -1.0, 0, o.EP, o.EP + 0.25, BILA);
      K.box(G, 0.4, L - 0.4, -1.02, -0.95, o.EP + 0.25, o.EP + 1.15, '#3a3c40');
    } else {
      K.okna(G, A, B, { pozice: OSY.filter((_, k) => k % 2 === 0).map((u) => u + sp / 2), pocet: Math.ceil(o.osy / 2), sirka: Math.min(2.6, sp * 1.4), rady: [[0.7, o.EP - 1.1]], oblouk: o.arkyr ? 'pul' : 0, sklo: SKLO2, ram: o.arkyr ? BILA : null, parapet: false, sviti: 0.8, od: 0.12 });
    }
    const rady = []; for (let h = o.EP + 0.9; h + 1.9 < o.E - 0.7; h += 3.25) rady.push([h, h + 1.9]);
    const ob = o.shop ? [rady[0]] : [];
    if (ob.length) K.okna(G, A, B, { pozice: OSY, pocet: o.osy, sirka: o.hl, rady: ob, oblouk: 'pul', sklo: SKLO, ram: BILA, ramS: 0.22, parapet: true });
    K.okna(G, A, B, { pozice: OSY, pocet: o.osy, sirka: o.hl, rady: rady.slice(ob.length), sklo: SKLO, ram: o.ramy, ramS: 0.15, parapet: true, pricle: BILA });
    for (const [h0] of rady.slice(0, -1)) K.box(G, 0.1, L - 0.1, -0.07, 0, h0 - 0.55, h0 - 0.35, BILA);   // parapetní kordony
    if (o.arkyr) {                                                   // arkýř přes 3 patra v pravé třetině
      const u = L * 0.68, Gx = G.sub(u, 0);
      K.box(Gx, -1.6, 1.6, -1.1, 0, o.EP + 0.6, o.E - 1.2, o.zed, { top: K.sv(o.strecha, 0.9) });
      for (const [h0, h1] of rady) K.okna(Gx, [-1.6, -1.1], [1.6, -1.1], { pocet: 2, sirka: 0.9, okraj: 0.5, rady: [[h0, h1]], sklo: SKLO, ram: o.ramy, ramS: 0.12, parapet: false });
    }
    // vikýře
    for (let k = 0; k < o.vik; k++) {
      const s = L * (k + 0.5) / o.vik, Wd = 1.5, d0 = 0.8;
      K.box(G, s - Wd / 2, s + Wd / 2, d0, d0 + 2.0, o.E, o.E + 2.0, o.zed, { top: o.strecha });
      if (o.vikT === 'troj') K.stit(G, [s - Wd / 2 - 0.1, d0], [s + Wd / 2 + 0.1, d0], o.E + 2.0, 0.8, o.zed, 'troj', { tl: 0.2, od: 0, rimsa: false });
      else K.stit(G, [s - Wd / 2 - 0.1, d0], [s + Wd / 2 + 0.1, d0], o.E + 2.0, 0.55, o.zed, 'pul', { tl: 0.2, od: 0, rimsa: false });
      K.okna(G, [s - Wd / 2, d0 - 0.02], [s + Wd / 2, d0 - 0.02], { pocet: 1, sirka: 0.9, rady: [[o.E + 0.3, o.E + 1.7]], sklo: SKLO, ram: BILA, ramS: 0.1, parapet: false });
    }
    // zadní a boční stěny: okna jen nad terénem a mimo štítové zdi k sousedním domům
    for (const e of K.hrany(G, P)) {
      if (e.L < 3 || e.n[1] < -0.8) continue;
      const ms = (e.A[0] + e.B[0]) / 2;
      if (Math.abs(e.n[0]) > 0.75 && ((ms < 1 && i > 0) || (ms > L - 1 && i < 3) || (i === 0 && ms < 1))) continue;   // hranice domů, Central
      const [mx, my] = G.xy(ms + e.n[0] * 2, (e.A[1] + e.B[1]) / 2 + e.n[1] * 2), tz = K.vyska(mx, my) - G.z;
      const top = Math.max(e.A[1], e.B[1]) > TF + 0.5 ? ZT - 0.6 : o.E - 0.7;
      const n = Math.max(1, Math.round(e.L / 2.8)), poz = Array.from({ length: n }, (_, k) => e.L * (k + 0.5) / n);
      K.okna(G, e.A, e.B, { pozice: poz, pocet: n, sirka: 1.0, rady: [[1.4, 3.2], ...rady].filter(([h0, h1]) => h0 > tz + 0.6 && h1 < top), sklo: SKLO, ram: null, parapet: false });
    }
    K.box(G, L * 0.3, L * 0.3 + 0.7, TF - 2.5, TF - 1.8, o.E + 2.5, o.E + 5.8, o.zed, { top: '#4e4a45' });   // komín
    if (o.arkyr) {                                                   // kulatá věžička na zadním nároží (ortofoto)
      const [vs, vt] = G.st(...w(1433.9, 715.9));
      K.valec(G, vs, vt, 2.4, 0.5, ZT, 12, o.zed);
      K.kupole(G, vs, vt, 2.5, ZT, 1.8, BRID, { n: 12 });
      K.box(G, vs - 0.05, vs + 0.05, vt - 0.05, vt + 0.05, ZT + 1.8, ZT + 2.8, '#3a3c3f');
    }
  }
}
