// Zámecká kolonáda (F. Ohmann 1911–1913), veřejně přístupná horní část pod Zámeckou věží: altán Horního zámeckého
// pramene s kopulí (oid 65e55a20), sloupová chodba s vyhlídkovým ochozem podél ulice Zámecký vrch (oid a3b32904)
// a oválný zahradní záhon na střeše lázní (oid 624e8b19). Dolní část kolonády je dnes součástí Zámeckých lázní
// (samostatný model zamecke-lazne). Podle fotek z Commons (altán: KV-Schlossberg-1/2, pohlednice 1913 a 1939),
// ortofota; výšky odhadnuté z fotek (laser DMP 1G tu body nemá).
export default function (M, K) {
  const S = K.svet;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const L = ([x, y]) => [x - OX, y - OY];
  const rel = (z) => z - M.g;
  const ter = (p) => rel(K.vyska(p[0], p[1]));
  const ring = (oid) => K.ccw(((M.data.budovy || []).find((b) => b.oid.startsWith(oid)) || { ring: [] }).ring.map(L));
  const smer = (A, B) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / l, (B[1] - A[1]) / l, l]; };

  const KAMEN = '#e4dac2', KAMEN2 = '#d3c7aa', RIMSA = '#eee7d4', SOKL = '#b4aa94', SLOUP = '#e8e0cb';
  const KOPULE = '#5f6d68', KOPULE2 = '#53605b', ZELEZO = '#3a3c3f', DLAZBA = '#cbc3b0', STIN = '#6f6a5f';
  const zima = K.sezona === 'winter';

  // ============ 1) altán Horního zámeckého pramene ============
  const RA = ring('65e55a20');
  const CA = RA.reduce((a, p) => [a[0] + p[0] / RA.length, a[1] + p[1] / RA.length], [0, 0]);
  const za = Math.min(...RA.map(ter)), zA = ter(CA);
  const G = S.sub(CA[0], CA[1], 0, zA);                         // h = 0 na terénu ve středu altánu
  const R0 = 3.55, RS = 3.05, H0 = 0.45, HS = H0 + 4.2, HK = HS + 0.85;
  K.jehlan(G, 0, 0, R0 + 0.35, R0 + 0.35, za - zA - 0.5, H0 - 0.2, 20, SOKL, { buf: 'X', vicko: true, rot: 0 });   // stupeň
  K.jehlan(G, 0, 0, R0, R0, H0 - 0.2, H0, 20, KAMEN2, { buf: 'X', vicko: DLAZBA, rot: 0 });                         // podlaha
  const NS = 10;
  for (let i = 0; i < NS; i++) {
    const a = (i + 0.5) / NS * Math.PI * 2, s = Math.cos(a) * RS, t = Math.sin(a) * RS;
    K.box(G.sub(s, t, a), -0.33, 0.33, -0.33, 0.33, H0, H0 + 0.35, RIMSA);
    K.jehlan(G, s, t, 0.25, 0.21, H0 + 0.35, HS - 0.3, 8, SLOUP, { buf: 'X', rot: 0 });
    K.jehlan(G, s, t, 0.24, 0.34, HS - 0.3, HS, 8, RIMSA, { buf: 'X', rot: 0, vicko: true });
  }
  // nádoba s vývěrem pramene uprostřed
  K.jehlan(G, 0, 0, 0.55, 0.45, H0, H0 + 0.9, 8, '#9c9384', { buf: 'X', vicko: '#5f7d8f', rot: 0 });
  K.jehlan(G, 0, 0, 0.12, 0.12, H0 + 0.9, H0 + 1.6, 6, '#6b6660', { buf: 'X', vicko: true, rot: 0 });
  // kladí a podhled
  K.jehlan(G, 0, 0, R0 - 0.2, R0 - 0.2, HS, HS + 0.4, 24, RIMSA, { buf: 'X', rot: 0 });
  K.jehlan(G, 0, 0, R0 - 0.15, R0 - 0.15, HS + 0.4, HS + 0.62, 24, KAMEN2, { buf: 'X', rot: 0 });
  K.jehlan(G, 0, 0, R0, R0 + 0.12, HS + 0.62, HK, 24, RIMSA, { buf: 'X', rot: 0 });
  K.jehlan(G, 0, 0, R0 - 0.2, R0 - 0.2, HS - 0.02, HS, 24, '#f0eadb', { buf: 'X', rot: 0, vicko: true });
  // kopule z plechu s žebry, nahoře makovice a hrot
  const prof = [[R0 + 0.15, 0], [R0 - 0.05, 0.25], [R0 - 0.35, 0.8], [R0 - 0.9, 1.45], [R0 - 1.7, 2.0], [R0 - 2.6, 2.35], [0.35, 2.5], [0.05, 2.55]];
  K.rotace(G, 0, 0, HK, prof, 16, KOPULE, { rot: 0 });
  for (let i = 0; i < 8; i++) {                                    // žebra
    const a = i / 8 * Math.PI * 2, P = (r, h) => [Math.cos(a) * r, Math.sin(a) * r, HK + h];
    for (let k = 0; k + 1 < prof.length - 1; k++) K.tram(G, P(prof[k][0] + 0.06, prof[k][1] + 0.03), P(prof[k + 1][0] + 0.06, prof[k + 1][1] + 0.03), 0.12, 0.08, KOPULE2);
  }
  K.valec(G, 0, 0, 0.32, HK + 2.45, HK + 2.75, 8, KOPULE2);
  K.koule(G, 0, 0, HK + 2.75, 0.22, '#8a8f8c');
  K.box(G, -0.04, 0.04, -0.04, 0.04, HK + 3.15, HK + 3.8, ZELEZO);

  // ============ 2) sloupová chodba s ochozem podél ulice ============
  const PW = K.zjednodus(ring('a3b32904'), 0.4);
  // západní (uliční) hrana: dva úseky od altánu k severu
  const W1 = L([1485.99, 1063.83]), W2 = L([1477.66, 1078.99]), W3 = L([1473.46, 1084.79]);
  const zd = rel(K.vyska(...CA)) + HK - 0.2;                     // ochoz zhruba ve výšce kladí altánu
  const clip = (Q, f) => {
    const out = [];
    for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], fa = f(a), fb = f(b);
      if (fa <= 0) out.push(a);
      if ((fa <= 0) !== (fb <= 0)) { const k = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
    }
    return out.length >= 3 ? out : null;
  };
  const HL = 2.8;                                                  // hloubka sloupové chodby
  // vnitřní hmota: vše dál než HL od uliční hrany (vnitřek je vlevo od směru W3 -> W1 … polygon je proti směru hodin)
  const odHrany = (A, B) => (p) => { const [dx, dy] = smer(A, B); return HL - ((p[0] - A[0]) * dy - (p[1] - A[1]) * dx); };
  let PIn = clip(PW, odHrany(W1, W2)); if (PIn) PIn = clip(PIn, odHrany(W2, W3));
  if (PIn) {
    K.hranol(S, PIn, K.dno, zd - 0.55, KAMEN, { vicko: false });
    for (const e of K.hrany(S, PIn)) {                              // zadní stěna chodby: tmavší, s půlkruhovými nikami a dveřmi
      const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
      const [dx, dy] = smer(W1, W2), dd = Math.abs((m[0] - W1[0]) * dy - (m[1] - W1[1]) * dx);
      const [ex, ey] = smer(W2, W3), de = Math.abs((m[0] - W2[0]) * ey - (m[1] - W2[1]) * ex);
      if (Math.min(dd, de) < HL + 0.6 && e.L > 2) {
        const z0 = Math.min(ter(e.A), ter(e.B));
        K.quad('X', S, [...e.A, z0 - 0.3], [...e.B, z0 - 0.3], [...e.B, zd - 0.55], [...e.A, zd - 0.55], K.sv(KAMEN, 0.82));
        K.okna(S, e.A, e.B, { rozestup: 2.6, sirka: 1.3, okraj: 1.0, rady: [[Math.max(ter(e.A), ter(e.B)) + 0.1, Math.max(ter(e.A), ter(e.B)) + 2.2]], oblouk: 'pul', sklo: STIN, ram: KAMEN2, ramS: 0.12, parapet: false, sviti: 0.15, od: 0.05 });
      } else if (e.L > 2) K.pasy(S, e.A, e.B, Math.min(ter(e.A), ter(e.B)), zd - 0.6, 0.6, K.sv(KAMEN, 0.92));
    }
  }
  // strop / ochoz přes celou šířku
  K.hranol(S, PW, zd - 0.55, zd, RIMSA, { vicko: DLAZBA });
  K.rimsa(S, PW, zd - 0.7, 0.2, 0.15, KAMEN2);
  // hranolové pilíře po uliční hraně
  for (const [A, B] of [[W1, W2], [W2, W3]]) {
    const [dx, dy, l] = smer(A, B), ang = Math.atan2(dy, dx), n = Math.max(1, Math.round(l / 2.6));
    for (let i = 0; i <= n; i++) {
      if (i === n && B === W2) continue;
      const u = l * i / n, p = [A[0] + dx * u + dy * 0.35, A[1] + dy * u - dx * 0.35];
      K.box(S.sub(p[0], p[1], ang), -0.3, 0.3, -0.3, 0.3, ter(p) - 0.4, zd - 0.55, SLOUP);
      K.box(S.sub(p[0], p[1], ang), -0.36, 0.36, -0.36, 0.36, zd - 0.85, zd - 0.55, RIMSA);
    }
  }
  // zábradlí ochozu: vysoké bílé sloupky (foto), mezi nimi železné madlo; po uliční hraně a u altánu
  const sloupky = (A, B, krok = 2.6) => {
    const [dx, dy, l] = smer(A, B), ang = Math.atan2(dy, dx), Gz = S.sub(A[0] + dy * 0.25, A[1] - dx * 0.25, ang);
    K.box(Gz, 0, l, -0.04, 0.04, zd + 0.95, zd + 1.02, ZELEZO);
    K.box(Gz, 0, l, -0.03, 0.03, zd + 0.45, zd + 0.5, ZELEZO);
    const n = Math.max(1, Math.round(l / krok));
    for (let i = 0; i <= n; i++) { const u = l * i / n; K.box(Gz, u - 0.2, u + 0.2, -0.2, 0.2, zd, zd + 1.35, RIMSA); K.box(Gz, u - 0.25, u + 0.25, -0.25, 0.25, zd + 1.35, zd + 1.45, KAMEN2); }
  };
  sloupky(W1, W2); sloupky(W2, W3);
  for (const e of K.hrany(S, PW)) {                                // ostatní okraje ochozu: nízké zábradlí
    const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2];
    const [dx, dy] = smer(W1, W2), dd = Math.abs((m[0] - W1[0]) * dy - (m[1] - W1[1]) * dx);
    const [ex, ey] = smer(W2, W3), de = Math.abs((m[0] - W2[0]) * ey - (m[1] - W2[1]) * ex);
    if (Math.min(dd, de) < 0.8 || e.L < 1.5 || Math.hypot(m[0] - CA[0], m[1] - CA[1]) < R0 + 0.8) continue;
    K.balustrada(S, e.A, e.B, zd, 0.95, ZELEZO, { krok: 1.6, sokl: false });
  }
  // truhlíky se zelení na ochozu (ortofoto)
  if (!zima) for (let i = 0; i < 5; i++) {
    const [dx, dy, l] = smer(W1, W3), u = 4 + i * (l - 6) / 4, p = [W1[0] + dx * u + dy * 4.2, W1[1] + dy * u - dx * 4.2];
    if (!K.vPolygonu(p[0], p[1], PW)) continue;
    K.box(S.sub(p[0], p[1]), -0.5, 0.5, -0.5, 0.5, zd, zd + 0.6, KAMEN2);
    K.rotace(S, p[0], p[1], zd + 0.6, [[0.45, 0], [0.7, 0.35], [0.55, 0.8], [0.05, 1.0]], 6, K.sezona === 'autumn' ? '#8f8448' : '#627d47', { buf: 'X' });
  }

  // ============ 3) oválný záhon na střeše lázní (Tržiště 2119) ============
  const PZ = K.zjednodus(ring('624e8b19'), 0.2);
  const zz = Math.max(...PZ.map(ter)) + 0.7;
  K.hranol(S, PZ, K.dno, zz, KAMEN2, { vicko: false });
  K.rimsa(S, PZ, zz - 0.15, 0.15, 0.12, RIMSA);
  const PZi = K.odsad(PZ, -0.35);
  K.hranol(S, PZi, zz - 0.2, zz - 0.05, '#6d6146', { vicko: zima ? '#e9ecee' : '#6f8550' });
  const CZ = PZ.reduce((a, p) => [a[0] + p[0] / PZ.length, a[1] + p[1] / PZ.length], [0, 0]);
  // uprostřed prosklený světlík lázní, okolo keře
  const [gx, gy] = smer(L([1489.6, 1051.04]), L([1495.62, 1055.71])), Gs = S.sub(CZ[0], CZ[1], Math.atan2(gy, gx));
  K.box(Gs, -1.6, 1.6, -1.0, 1.0, zz - 0.1, zz + 0.35, RIMSA);
  K.sedlo(Gs, -1.5, 1.5, -0.9, 0.9, zz + 0.35, 0.55, '#8ea0ad', { presah: 0.02, tasky: false, stit: '#8ea0ad' });
  if (!zima) for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2, p = [CZ[0] + Math.cos(a) * 3.0 * (0.8 + 0.3 * K.hash(i, 3)), CZ[1] + Math.sin(a) * 2.4];
    if (K.vPolygonu(p[0], p[1], K.odsad(PZ, -0.7))) K.rotace(S, p[0], p[1], zz - 0.05, [[0.45, 0], [0.6, 0.35], [0.4, 0.75], [0.05, 0.9]], 6, K.sezona === 'autumn' ? '#9a7f42' : '#5c7a44', { buf: 'X' });
  }
}
