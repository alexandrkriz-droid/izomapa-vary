// Zámecké lázně (A. Mikoláš 2000–2003, přestavba Ohmannovy Zámecké kolonády): lázně zabudované do svahu pod Zámeckou věží.
// Z mapy je vidět: světlý kamenný blok s vyhlídkovou terasou (oid 9e0e8ce5, kavárna, pergoly, stromky v truhlících),
// níž trojúhelníková zelená střecha s kruhovými světlíky (mezi terasou, stromy u silnice a Tržní kolonádou – v datech
// budova není, kreslí se navíc) a vstupní rotunda se sloupy na náměstíčku (bod Wikidat Zámecké kolonády).
// Terén mapy je tu hladký svah, skutečné úrovně jsou stupňovité: výšky se proto počítají od náměstíčka u rotundy
// (Zp) podle skutečných rozdílů (rotunda 6,4 m, střecha se světlíky Zp + 5,4, terasa Zp + 7,6 – nad Tržní kolonádou).
// Podle fotek z Commons (rotunda 05–07, terasa a světlíky: Panorama Karlsbad 3, od JV: Marktbrunnkolonnade), ortofota.
export default function (M, K) {
  const S = K.svet;
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const L = ([x, y]) => [x - OX, y - OY];                      // světové souřadnice z json -> místní
  const rel = (z) => z - M.g;                                   // absolutní výška mapy -> nad M.g
  const ter = (p) => rel(K.vyska(p[0], p[1]));

  const KAMEN = '#e2d7bd', KAMEN2 = '#d2c5a6', RIMSA = '#ece5d1', SOKL = '#b9ae95', ZELEZO = '#3a3c3f';
  const SKLO = '#4f6273', DLAZBA = '#cfc7b4', ZELEN = '#7f8a5a', ZELEN2 = '#8f8c66', SVETLIK = '#dfe5e6', PLATNO = '#f0ece2';
  const zima = K.sezona === 'winter';

  // ---- úrovně ----
  const ROT = L([1493.84, 1017.84]);                            // střed rotundy
  const Zp = ter(ROT);                                          // náměstíčko před rotundou
  const Zs = Zp + 5.4;                                          // střecha se světlíky
  const Zt = Zp + 7.6;                                          // vyhlídková terasa
  const RK0 = 3.85;                                             // poloměr rotundy (kladí)

  // ---- pomocné ----
  const smer = (A, B) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / l, (B[1] - A[1]) / l, l]; };
  // zábradlí: kamenné sloupky po krok, kovové madlo a příčka (vnějšek vpravo od A -> B, odsazení od dovnitř)
  function zabradli(A, B, h, v = 1.05, krok = 2.4, od = 0.15) {
    const [dx, dy, l] = smer(A, B), nx = dy, ny = -dx;
    const a = [A[0] - nx * od, A[1] - ny * od], ang = Math.atan2(dy, dx);
    const G = S.sub(a[0], a[1], ang);
    K.box(G, 0, l, -0.05, 0.05, h + v - 0.07, h + v, ZELEZO);
    K.box(G, 0, l, -0.03, 0.03, h + v * 0.45, h + v * 0.5, ZELEZO);
    const n = Math.max(1, Math.round(l / krok));
    for (let i = 0; i <= n; i++) { const u = l * i / n; K.box(G, u - 0.14, u + 0.14, -0.14, 0.14, h, h + v + 0.08, RIMSA); }
  }
  // kruhové okno (okulus) na zdi A -> B ve vzdálenosti u, střed ve výšce h
  function okulus(A, B, u, h, r) {
    const [dx, dy] = smer(A, B), nx = dy, ny = -dx, od = 0.05;
    const P = (x, z, k) => [A[0] + dx * (u + x) + nx * k, A[1] + dy * (u + x) + ny * k, h + z];
    for (let i = 0; i < 8; i++) {
      const a0 = i / 8 * Math.PI * 2, a1 = (i + 1) / 8 * Math.PI * 2;
      K.tri('X', S, P(0, 0, od), P(Math.cos(a0) * r, Math.sin(a0) * r, od), P(Math.cos(a1) * r, Math.sin(a1) * r, od), SKLO, [K.hash(u, h) < 0.3 ? 0.55 : 0, 1, 0, 0]);
      K.quad('X', S, P(Math.cos(a0) * r, Math.sin(a0) * r, od + 0.02), P(Math.cos(a1) * r, Math.sin(a1) * r, od + 0.02),
        P(Math.cos(a1) * r * 1.3, Math.sin(a1) * r * 1.3, od + 0.02), P(Math.cos(a0) * r * 1.3, Math.sin(a0) * r * 1.3, od + 0.02), RIMSA);
    }
  }
  // fasáda kamenného bloku: lizény, okna v řadách (jen nad terénem), nahoře okuly
  function fasada(e, top, o = {}) {
    const zmin = Math.min(ter(e.A), ter(e.B));
    const poz = []; const n = Math.max(1, Math.round(e.L / 3.4));
    for (let i = 0; i <= n; i++) poz.push(Math.min(e.L - 0.3, Math.max(0.3, e.L * i / n)));
    K.pilastry(S, e.A, e.B, poz, 0.55, 0.12, K.dno, top - 0.6, KAMEN2);
    K.pasy(S, e.A, e.B, zmin, top - 0.6, 0.7, K.sv(KAMEN, 0.93));
    if (e.soused > 0.6 || e.L < 2.5) return;
    const stred = poz.slice(0, -1).map((u, i) => (u + poz[i + 1]) / 2);
    if (o.okuly !== false) for (const u of stred) okulus(e.A, e.B, u, top - 1.9, 0.48);
    for (let h1 = top - 3.4; h1 - 2.0 > zmin + 0.6; h1 -= 3.4) {
      K.okna(S, e.A, e.B, { pozice: stred, pocet: stred.length, sirka: o.sirka ?? 1.3, rady: [[h1 - 2.0, h1]], sklo: SKLO, ram: RIMSA, ramS: 0.12, parapet: false, sviti: 0.3 });
    }
  }

  // ============ 1) blok s terasou (oid 9e0e8ce5) ============
  const PT = K.pudorys(0, S, 0.3);
  K.hranol(S, PT, K.dno, Zt - 0.6, KAMEN, { vicko: false });
  K.hranol(S, PT, Zt - 0.6, Zt, RIMSA, { vicko: DLAZBA });
  K.rimsa(S, PT, Zt - 0.75, 0.3, 0.2, RIMSA);
  const AT = L([1494.1, 1040.39]), BT = L([1507.16, 1024.09]);       // hrana k trojúhelníkové střeše
  const naTroj = (e) => { const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2], [dx, dy, l] = smer(AT, BT); const k = ((m[0] - AT[0]) * dx + (m[1] - AT[1]) * dy) / l, d = Math.abs((m[0] - AT[0]) * dy - (m[1] - AT[1]) * dx); return k > 0 && k < 1 && d < 1.0; };
  for (const e of K.hrany(S, PT)) {
    if (naTroj(e)) {                                               // nad střechou se světlíky jen nízká stěna s okny
      K.okna(S, e.A, e.B, { rozestup: 2.6, sirka: 1.5, okraj: 1.2, rady: [[Zs + 0.35, Zt - 0.9]], sklo: SKLO, ram: RIMSA, ramS: 0.1, parapet: false, sviti: 0.4 });
    } else if (e.L > 1.5) fasada(e, Zt - 0.6, { okuly: e.L > 6 });
    zabradli(e.A, e.B, Zt);
  }
  // terasa: truhlíky se stromky podél JZ a SV okraje, pergoly s plátnem, slunečníky
  const PTi = K.odsad(PT, -1.3);
  const truhlik = (p, k = 1) => {
    const G = S.sub(p[0], p[1]);
    K.box(G, -0.55, 0.55, -0.55, 0.55, Zt, Zt + 0.75, KAMEN2, { top: '#5e5240' });
    K.box(G, -0.08, 0.08, -0.08, 0.08, Zt + 0.75, Zt + 1.9, '#5a4634');
    if (zima) return;
    const cz = K.sezona === 'autumn' ? '#9a8a45' : K.sezona === 'spring' ? '#7f9c56' : '#5f7a45';
    K.rotace(S, p[0], p[1], Zt + 1.5, [[0.35, 0], [0.85 * k, 0.6], [0.9 * k, 1.6], [0.6 * k, 2.6], [0.05, 3.3 * k]], 7, cz, { buf: 'X' });
  };
  for (const e of K.hrany(S, PTi)) {
    if (e.L < 8) continue;
    const n = Math.max(1, Math.floor(e.L / 5.6));
    for (let i = 0; i <= n; i++) { const k = i / n; truhlik([e.A[0] + (e.B[0] - e.A[0]) * k, e.A[1] + (e.B[1] - e.A[1]) * k], 0.85 + 0.25 * K.hash(i, e.L)); }
  }
  // pergoly (bílé rámy s plátěnou stříškou) v kavárně u JZ okraje
  const [ux, uy, ul] = smer(AT, BT), ang = Math.atan2(uy, ux), nx = -uy, ny = ux;   // n míří do terasy
  for (const [k0, k1] of [[0.12, 0.42], [0.52, 0.86]]) {
    const c = [AT[0] + ux * ul * (k0 + k1) / 2 + nx * 4.2, AT[1] + uy * ul * (k0 + k1) / 2 + ny * 4.2];
    const G = S.sub(c[0], c[1], ang), hl = ul * (k1 - k0) / 2;
    for (const s of [-hl, 0, hl]) for (const t of [-1.6, 1.6]) K.box(G, s - 0.07, s + 0.07, t - 0.07, t + 0.07, Zt, Zt + 2.6, '#f2f0ea');
    K.box(G, -hl, hl, -1.7, 1.7, Zt + 2.6, Zt + 2.72, '#f2f0ea');
    if (!zima) K.sedlo(G, -hl, hl, -1.8, 1.8, Zt + 2.72, 0.5, PLATNO, { presah: 0.1, tasky: false, stit: false });
  }
  if (!zima) {                                                    // slunečníky ve střední části terasy
    const cT = PT.reduce((a, p) => [a[0] + p[0] / PT.length, a[1] + p[1] / PT.length], [0, 0]);
    for (const [ds, dt] of [[-3, 2], [1.5, 3.5], [3.5, -1.5], [-1, -2.5]]) {
      const p = [cT[0] + ds, cT[1] + dt];
      K.box(S.sub(p[0], p[1]), -0.04, 0.04, -0.04, 0.04, Zt, Zt + 2.3, '#d8d2c4');
      K.jehlan(S, p[0], p[1], 1.5, 0, Zt + 2.0, Zt + 2.6, 8, '#ece6d8', { buf: 'X' });
    }
  }

  // ============ 2) zelená střecha se světlíky (mezi terasou, silnicí a Tržní kolonádou) ============
  const PS = [L([1492.55, 1021.56]), L([1501.2, 1019.5]), L([1507.16, 1024.09]), L([1494.1, 1040.39])];
  // obecné stromy mapy uvnitř střechy a rotundy pryč (v datech tu budova není)
  for (let x = Math.min(...PS.map((p) => p[0])); x < Math.max(...PS.map((p) => p[0])); x += 2.5)
    for (let y = Math.min(...PS.map((p) => p[1])); y < Math.max(...PS.map((p) => p[1])); y += 2.5)
      if (K.vPolygonu(x, y, PS)) K.stromyPryc(S, x, y, 2.2);
  K.stromyPryc(S, ROT[0], ROT[1], RK0 + 0.8);
  K.hranol(S, PS, K.dno, Zs - 0.5, KAMEN, { vicko: false });
  K.hranol(S, PS, Zs - 0.5, Zs, RIMSA, { vicko: false });
  K.deska(S, K.odsad(PS, -0.3), Zs - 0.05, zima ? '#d9dcdc' : ZELEN, { aw: [0, 1, 1, 0] });
  for (const e of K.hrany(S, PS)) {
    if (naTroj(e)) continue;
    // obruba střechy
    const [dx, dy, l] = smer(e.A, e.B), G = S.sub(e.A[0], e.A[1], Math.atan2(dy, dx));
    K.box(G, 0, l, -0.3, 0.02, Zs - 0.5, Zs + 0.25, RIMSA);
    zabradli(e.A, e.B, Zs + 0.25, 1.0, 2.2, 0.2);
    if (e.L < 3) continue;
    // fasáda: lizény a vysoká okna mezi nimi (foto 05 vlevo od rotundy)
    const zmin = Math.min(ter(e.A), ter(e.B));
    const n = Math.max(1, Math.round(e.L / 3.0)), poz = [];
    for (let i = 0; i <= n; i++) poz.push(Math.min(e.L - 0.3, Math.max(0.3, e.L * i / n)));
    K.pilastry(S, e.A, e.B, poz, 0.6, 0.18, K.dno, Zs - 0.5, KAMEN2);
    const stred = poz.slice(0, -1).map((u, i) => (u + poz[i + 1]) / 2);
    K.okna(S, e.A, e.B, { pozice: stred, pocet: stred.length, sirka: 1.4, rady: [[Math.max(zmin + 0.5, Zs - 4.4), Zs - 1.1]], sklo: SKLO, ram: null, parapet: false, sviti: 0.35 });
  }
  // kruhové světlíky v pravidelné síti (ortofoto: ~20 bílých kopulí)
  const [ex, ey] = smer(PS[0], PS[1]), [fx, fy] = [-ey, ex];
  for (let i = -2; i < 12; i++) for (let j = 0; j < 12; j++) {
    const p = [PS[0][0] + ex * (1.6 + i * 2.6 + (j % 2) * 1.3) + fx * (1.5 + j * 2.25), PS[0][1] + ey * (1.6 + i * 2.6 + (j % 2) * 1.3) + fy * (1.5 + j * 2.25)];
    if (!K.vPolygonu(p[0], p[1], K.odsad(PS, -1.1))) continue;
    K.valec(S, p[0], p[1], 0.62, Zs - 0.1, Zs + 0.15, 8, RIMSA);
    K.kupole(S, p[0], p[1], 0.55, Zs + 0.15, 0.4, SVETLIK, { n: 8, m: 2, buf: 'X', aw: [0.3, 1, 1, 0] });
  }
  if (!zima) for (let i = 0; i < 14; i++) {                       // trsy rozchodníků na střeše
    const p = [PS[0][0] + ex * (2 + K.hash(i, 1) * 9) + fx * (2 + K.hash(i, 2) * 15), PS[0][1] + ey * (2 + K.hash(i, 1) * 9) + fy * (2 + K.hash(i, 2) * 15)];
    if (K.vPolygonu(p[0], p[1], K.odsad(PS, -0.8))) K.jehlan(S, p[0], p[1], 0.7, 0.3, Zs - 0.05, Zs + 0.12, 6, ZELEN2, { buf: 'X', vicko: true });
  }

  // ============ 3) vstupní rotunda (sloupy, kladí s vlnovcem, ploché zastřešení) ============
  const Gr = S.sub(ROT[0], ROT[1], Math.atan2(-0.94, -0.34), Zp);   // +s míří k JJZ = vstup
  const RS = 3.35, RK = RK0, HS = 4.95, HK = 6.4;
  const zr = Math.min(...Array.from({ length: 8 }, (_, i) => ter([ROT[0] + Math.cos(i * 0.785) * RK, ROT[1] + Math.sin(i * 0.785) * RK]))) - Zp;
  K.jehlan(Gr, 0, 0, RK + 0.3, RK + 0.3, zr - 0.5, 0.18, 20, SOKL, { buf: 'X', vicko: true, rot: 0 });       // podesta
  K.jehlan(Gr, 0, 0, 2.5, 2.5, 0.18, HS, 16, KAMEN, { buf: 'X', rot: 0 });                                    // jádro z kamenných bloků
  for (let k = 1; k < 5; k++) K.jehlan(Gr, 0, 0, 2.53, 2.53, k * 1.05 - 0.03, k * 1.05 + 0.03, 16, KAMEN2, { buf: 'X', rot: 0 });
  // prosklený otočný vstup a nápisová deska nad ním (bez písma) na čele jádra
  K.box(Gr, 2.35, 2.62, -1.05, 1.05, 0.18, 2.75, '#3f6b62', { aw: [0.5, 1, 0, 0] });
  K.box(Gr, 2.4, 2.66, -1.25, 1.25, 2.75, 3.35, RIMSA);
  K.okna(Gr, [2.5, 2.3], [-1.2, 2.5], { pocet: 1, sirka: 0.7, rady: [[2.6, 3.4]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  K.okna(Gr, [-1.2, -2.5], [2.5, -2.3], { pocet: 1, sirka: 0.7, rady: [[2.6, 3.4]], oblouk: 'pul', sklo: SKLO, ram: null, parapet: false });
  // sloupy (kanelované, světlý kámen) po obvodu
  const NS = 12;
  for (let i = 0; i < NS; i++) {
    const a = (i + 0.5) / NS * Math.PI * 2, s = Math.cos(a) * RS, t = Math.sin(a) * RS;
    if (Math.cos(a) < -0.55) continue;                             // vzadu sloupy splývají se stavbou
    K.box(Gr.sub(s, t), -0.36, 0.36, -0.36, 0.36, 0.18, 0.55, RIMSA);
    K.jehlan(Gr, s, t, 0.27, 0.23, 0.55, HS - 0.3, 8, '#eae2cc', { buf: 'X', rot: 0 });
    K.jehlan(Gr, s, t, 0.26, 0.38, HS - 0.3, HS, 8, RIMSA, { buf: 'X', rot: 0, vicko: true });
  }
  // kladí: architráv, vlys s vlnovcem (tmavší pás), římsa a ploché zastřešení
  K.jehlan(Gr, 0, 0, RK - 0.25, RK - 0.25, HS, HS + 0.45, 24, RIMSA, { buf: 'X', rot: 0 });
  K.jehlan(Gr, 0, 0, RK - 0.2, RK - 0.2, HS + 0.45, HS + 0.95, 24, '#d9cfb6', { buf: 'X', rot: 0 });
  K.jehlan(Gr, 0, 0, RK, RK + 0.12, HS + 0.95, HK, 24, RIMSA, { buf: 'X', rot: 0 });
  K.jehlan(Gr, 0, 0, RK + 0.12, RK - 0.35, HK, HK + 0.12, 24, '#cfc8b8', { buf: 'X', rot: 0, vicko: '#a9a291' });
  K.jehlan(Gr, 0, 0, RK - 0.25, RK - 0.25, HS - 0.02, HS, 24, '#efe8d6', { buf: 'X', rot: 0, vicko: true });  // podhled
}
