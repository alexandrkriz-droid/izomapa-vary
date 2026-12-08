// Vila Skt. Georg (Havlíčkova 1370), art deco 1932, stavitel Julius Srb. Modelář: modelar-z.
// Kubická hmota 13 × 13 m, přízemí + 3 patra + podkroví. Hlavní průčelí na Z (k ulici): půlkruhový portikus se sloupy,
// nad ním svislý sled půlkruhových balkonů s odstupňovanými konzolami před velkými obloukovými otvory, po stranách
// polygonální nárožní arkýře (2. a 3. patro) s reliéfními parapety a tyrkysovými sloupky, v podkroví nástavec se dvěma
// trojúhelníkovými štítky a středním půlkruhovým atikovým štítem s oválným oknem. Stanová střecha s prohnutou (zvlněnou)
// spodní částí, červenohnědý šindel. Na bočních stranách (J, S) střední hranolové rizality s balkonky a velkým vikýřem
// s konvexním štítem. Na SV nároží nízká garáž s terasou (oid ef77f883 přidán do oids).
// Podle fotek z Commons 01–10 (vše tato vila; Z průčelí, JZ nároží), ortofota a laseru (medián 14,9, p98 17,5, max 18,0).
// Rámec G: s = východ, t = sever, střed hlavní hmoty; terén Z −0,5, V +1,0 m vůči M.g.
export default function (M, K) {
  const ox = M.data.ram.x - M.ram.x, oy = M.data.ram.y - M.ram.y;
  const G = K.ramec(1155.70 - ox, 1779.50 - oy, M.g, -0.0237);
  const ZED = '#e6dbc3', DET = '#f0e8d6', RELIEF = '#d8cfbd', SOKL = '#b9ae98', STRECHA = '#8a5243', TYRK = '#4b8482';
  const SKLO = '#3e4a56', RAM = '#f5f3ee', TMAVA = '#4b4440';
  const Z = -0.5;                                  // terén u západního průčelí
  const h = (x) => Z + x;
  const A = 6.55, E = h(14.0);                     // polovina strany, okap (zeď)
  const P = [[-A, -A], [A, -A], [A, A], [-A, A]];

  // ===== 1) hmota =====
  K.hranol(G, P, K.dno, h(0.4), SOKL, { vicko: false });
  K.hranol(G, P, h(0.4), E, ZED, { vicko: false });
  K.rimsa(G, P, h(3.75), 0.28, 0.12, DET);                       // kordon nad přízemím
  K.rimsa(G, P, E - 0.35, 0.35, 0.2, DET);

  // okna (zeď A -> B, vnějšek vpravo)
  const W = { z: [[-A, A], [-A, -A]], j: [[-A, -A], [A, -A]], v: [[A, -A], [A, A]], s: [[A, A], [-A, A]] };
  const ok = (e, poz, rady, o = {}) => K.okna(G, W[e][0], W[e][1], { pozice: poz, pocet: poz.length, sirka: 1.25, rady, sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, ...o });
  // západ (u od severu): přízemí a 1. patro obloukové pod arkýři
  ok('z', [1.9, 11.2], [[h(1.0), h(2.6)]], { oblouk: 'pul', sirka: 1.3 });
  ok('z', [1.9, 11.2], [[h(4.6), h(6.2)]], { oblouk: 'pul', sirka: 1.3 });
  // jih a sever: tři osy + rizalit ve středu
  for (const e of ['j', 's']) {
    ok(e, [2.2, 10.9], [[h(1.0), h(2.6)]], { oblouk: 'pul', sirka: 1.2 });
    ok(e, [2.2, 10.9], [[h(4.6), h(6.4)], [h(8.0), h(9.9)], [h(11.4), h(13.1)]], { sirka: 1.3 });
  }
  // východ (odvrácený, zjednodušeně)
  ok('v', [2.6, 6.55, 10.5], [[h(1.4), h(2.8)], [h(4.6), h(6.4)], [h(8.0), h(9.9)], [h(11.4), h(13.1)]], { sirka: 1.2, ram: null });

  // ===== 2) nárožní arkýře na západním průčelí =====
  const BAY = [[-1.9, -0.3], [1.9, -0.3], [1.1, 0.95], [-1.1, 0.95]];
  const BAY2 = K.odsad(BAY, 0.07);
  const zuz = (Gb, P1, h1, P2, h2, col) => { for (let i = 0; i < P1.length; i++) { const j = (i + 1) % P1.length; K.quad('X', Gb, [...P1[i], h1], [...P1[j], h1], [...P2[j], h2], [...P2[i], h2], col); } };
  for (const tc of [-4.65, 4.65]) {
    const Gb = G.sub(-A, tc, Math.PI / 2);                       // s podél průčelí (k severu), t ven (na západ)
    const b0 = h(7.4), b1 = E - 0.55;
    // odstupňovaná konzola pod arkýřem
    const MALY = BAY.map(([s, t]) => [s * 0.55, t < 0 ? t : 0.25]);
    zuz(Gb, MALY, b0 - 0.9, BAY2, b0 - 0.15, DET);
    K.hranol(Gb, BAY2, b0 - 0.15, b0, DET, { vicko: false });
    K.hranol(Gb, BAY, b0, b1, ZED, { vicko: DET });
    // reliéfní parapety (světlejší pás s plastikami) pod okny obou pater
    for (const [p0, p1] of [[b0, h(8.3)], [h(10.4), h(11.3)]]) {
      K.hranol(Gb, BAY2, p0, p1, RELIEF, { vicko: false });
      K.rimsa(Gb, BAY, p1, 0.12, 0.12, DET);
      for (let i = 1; i < 4; i++) {
        const a = BAY2[i], b = BAY2[(i + 1) % 4];
        for (const k of [0.3, 0.7]) K.box(Gb.sub(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])), -0.18, 0.18, -0.02, 0.06, p0 + 0.2, p1 - 0.15, K.sv(RELIEF, 0.86));
      }
    }
    // okna na třech stěnách arkýře + tyrkysové soustružené sloupky na hranách
    for (let i = 1; i < 4; i++) {
      const a = BAY[i], b = BAY[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = i === 2 ? 2 : 1;
      K.okna(Gb, a, b, { pocet: n, sirka: n === 2 ? 0.85 : L * 0.62, okraj: 0.3, rady: [[h(8.45), h(9.95)], [h(11.45), h(12.95)]], sklo: SKLO, ram: RAM, ramS: 0.08, pricle: RAM, parapet: false });
    }
    for (const [s, t] of [BAY[2], BAY[3], [0, 0.95]]) for (const [z0, z1] of [[h(8.3), h(10.4)], [h(11.3), b1 - 0.1]]) K.valec(Gb, s, t + 0.04, 0.11, z0, z1, 6, TYRK);
    K.hranol(Gb, BAY2, b1 - 0.1, b1 + 0.2, DET, { vicko: DET });
  }

  // ===== 3) střední osa západního průčelí: portikus, balkony, oblouky =====
  const oblouk = (r, n, s0 = -A) => Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / n; return [s0 - Math.cos(a) * r, -Math.sin(a) * r]; });
  // obloukové otvory (lodžie) nad sebou
  ok('z', [6.55], [[h(4.2), h(5.8)]], { oblouk: 'pul', sirka: 2.2, pricle: false, ram: DET, ramS: 0.2, parapet: false });
  ok('z', [6.55], [[h(7.6), h(9.2)], [h(11.0), h(12.6)]], { oblouk: 'pul', sirka: 2.5, ram: DET, ramS: 0.2, parapet: false });
  // portikus: půlkruh R 2,6 m, čtyři pilíře, plná atika (pás), nad ní balkon
  const R = 2.6, PORT = oblouk(R, 12), PORT_I = oblouk(R - 0.35, 12);
  K.deska(G, PORT, h(0.45), '#cfc6b4');
  K.box(G, -A - 0.6, -A, -1.4, 1.4, h(0.4), h(2.9), TMAVA);                       // vstup (prosklené dveře)
  for (const a of [-0.95, -0.32, 0.32, 0.95]) K.box(G.sub(-A - Math.cos(a) * (R - 0.35), -Math.sin(a) * (R - 0.35), -a), -0.22, 0.22, -0.22, 0.22, h(0.45), h(3.0), DET);
  zuz(G, PORT, h(3.0), PORT, h(3.9), DET);
  zuz(G, PORT_I, h(3.0), PORT_I, h(3.0), DET);
  K.deska(G, PORT, h(3.9), '#bdb4a3');
  K.deska(G, [...PORT].reverse(), h(3.0), K.sv(DET, 0.8));
  for (let i = 0; i < PORT_I.length - 1; i++) {                                   // tenké zábradlí balkonu nad portikem
    const [a, b] = [PORT_I[i], PORT_I[i + 1]];
    K.tram(G, [a[0], a[1], h(4.9)], [b[0], b[1], h(4.9)], 0.06, 0.06, TYRK);
  }
  for (let i = 1; i < PORT_I.length - 1; i += 2) K.box(G.sub(...PORT_I[i]), -0.03, 0.03, -0.03, 0.03, h(3.9), h(4.9), TYRK);
  // půlkruhové balkony 2. a 3. patra s odstupňovanými konzolami a vypouklým tyrkysovým zábradlím
  for (const z of [h(7.4), h(10.8)]) {
    const B1 = oblouk(1.5, 10), B2 = oblouk(1.62, 10);
    zuz(G, B1, z - 0.25, B1, z, DET);
    K.deska(G, B1, z, '#bdb4a3');
    K.rotace(G, -A, 0, z - 1.25, [[0.15, 0], [0.5, 0.35], [0.8, 0.4], [1.0, 0.7], [1.25, 0.75], [1.5, 1.0]], 10, DET, { buf: 'X' });
    for (let i = 0; i < B2.length; i++) K.box(G.sub(...B2[i], 0), -0.04, 0.04, -0.04, 0.04, z, z + 1.0, TYRK);
    for (let i = 0; i < B2.length - 1; i++) {
      const [a, b] = [B2[i], B2[i + 1]];
      for (const zz of [z + 0.25, z + 0.95]) K.tram(G, [a[0], a[1], zz], [b[0], b[1], zz], 0.12, 0.06, TYRK);
    }
  }

  // ===== 4) střecha: stanová, dole prohnutá (zvlněná mansarda) =====
  const pr = 1.0;
  const prof = [[-pr, E - 0.25], [0.0, E + 0.15], [0.55, E + 0.95], [1.05, E + 2.0], [1.5, E + 2.7], [2.2, E + 3.1]];
  const apex = h(18.4);
  const ring = (d) => [[-A + d, -A + d], [A - d, -A + d], [A - d, A - d], [-A + d, A - d]];
  const aw = [1, G.P(0, 0, apex)[1], G.P(0, 0, E - 0.25)[1], 0];
  for (let k = 0; k + 1 < prof.length; k++) {
    const r0 = ring(prof[k][0]), r1 = ring(prof[k + 1][0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad('R', G, [...r0[i], prof[k][1]], [...r0[j], prof[k][1]], [...r1[j], prof[k + 1][1]], [...r1[i], prof[k + 1][1]], STRECHA, aw); }
  }
  { const rl = ring(prof[prof.length - 1][0]), hl = prof[prof.length - 1][1]; for (let i = 0; i < 4; i++) K.tri('R', G, [...rl[i], hl], [...rl[(i + 1) % 4], hl], [0, 0, apex], STRECHA, aw); }
  K.deska(G, [...ring(-pr)].reverse(), E - 0.25, K.sv(DET, 0.75));               // podhled okapu
  K.hranol(G, ring(-pr), E - 0.45, E - 0.25, '#6d6f70', { vicko: false });         // žlab

  // ===== 5) podkroví: západní nástavec se štítky a atikou =====
  {
    const s0 = -A - 0.05, s1 = -A + 3.4, t0 = -3.2, t1 = 3.2, top = h(16.9);
    K.box(G, s0, s1, t0, t1, E - 0.4, top, ZED);
    K.rimsa(G, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], top - 0.3, 0.3, 0.18, DET);
    const Ws = [s0, t1], Wj = [s0, t0];
    K.okna(G, Ws, Wj, { pozice: [1.0, 5.4], pocet: 2, sirka: 0.95, rady: [[h(14.6), h(15.9)]], sklo: SKLO, ram: DET, ramS: 0.12, pricle: RAM, od: 0.06 });
    K.okna(G, Ws, Wj, { pozice: [3.2], pocet: 1, sirka: 1.6, rady: [[E + 0.1, h(16.0)]], sklo: SKLO, ram: DET, ramS: 0.15, parapet: false, od: 0.06 });   // dveře lodžie
    K.box(G, s0 - 1.1, s0, -1.4, 1.4, E - 0.1, E + 0.1, DET);                       // balkon podkroví
    for (const zz of [E + 0.4, E + 1.0]) K.box(G, s0 - 1.1, s0 - 1.04, -1.4, 1.4, zz - 0.05, zz + 0.05, TYRK);
    for (let t = -1.3; t <= 1.31; t += 0.26) K.box(G, s0 - 1.1, s0 - 1.04, t - 0.03, t + 0.03, E + 0.1, E + 1.0, TYRK);
    K.box(G, s0 - 1.2, s0, -1.4, 1.4, h(16.3), h(16.36), '#5f6d75');               // skleněná stříška
    // trojúhelníkové štítky nad bočními okny a střední půlkruhová atika s oválným oknem
    for (const [a, b] of [[[s0, t1], [s0, 1.0]], [[s0, -1.0], [s0, t0]]]) K.stit(G, a, b, top, 0.85, DET, 'troj', { tl: 0.35, od: -0.05 });
    K.stit(G, [s0, 1.2], [s0, -1.2], top - 0.1, 1.55, ZED, 'pul', { tl: 0.4, od: -0.1, lem: DET });
    K.box(G, s0 + 0.3, s1 - 0.6, -1.2, 1.2, top - 0.2, top + 1.0, ZED);
    const Go = G.sub(s0 - 0.12, 0, Math.PI / 2);
    for (let i = 0; i < 10; i++) { const a0 = i / 10 * Math.PI * 2, a1 = (i + 1) / 10 * Math.PI * 2, zc = top + 0.55; K.tri('X', Go, [0, 0, zc], [Math.cos(a0) * 0.5, -0.02, zc + Math.sin(a0) * 0.32], [Math.cos(a1) * 0.5, -0.02, zc + Math.sin(a1) * 0.32], SKLO); }
  }
  // boční vikýřové nástavce rizalitů (J a S) s konvexním štítem; rizality s balkonky
  for (const sg of [-1, 1]) {
    const tw = sg * A, R0 = [-1.8, tw], R1 = [1.8, tw];
    const tA = sg * (A + 0.45);
    K.box(G, -1.8, 1.8, Math.min(sg * (A - 0.2), tA), Math.max(sg * (A - 0.2), tA), h(0.4), E, ZED);
    const [a, b] = sg < 0 ? [[-1.8, tA], [1.8, tA]] : [[1.8, tA], [-1.8, tA]];
    K.okna(G, a, b, { pocet: 1, sirka: 1.3, rady: [[h(1.0), h(2.6)]], oblouk: 'pul', sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM });
    K.okna(G, a, b, { pocet: 1, sirka: 1.5, rady: [[h(4.4), h(6.6)], [h(7.8), h(10.0)], [h(11.2), h(13.3)]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, parapet: false });
    for (const z of [h(7.6), h(11.0)]) {
      const GB = G.sub(0, tA, sg < 0 ? 0 : Math.PI);
      K.box(GB, -1.3, 1.3, -0.85, 0, z - 0.18, z, DET);
      K.box(GB, -1.3, 1.3, -0.85, -0.8, z + 0.85, z + 0.95, TYRK);
      for (let s = -1.25; s <= 1.26; s += 0.25) K.box(GB, s - 0.03, s + 0.03, -0.85, -0.8, z, z + 0.9, TYRK);
    }
    // vikýř v podkroví
    const t0 = Math.min(tA, sg * (A - 3.2)), t1 = Math.max(tA, sg * (A - 3.2));
    K.box(G, -1.9, 1.9, t0, t1, E - 0.4, h(16.4), ZED);
    K.okna(G, a, b, { pocet: 1, sirka: 1.5, rady: [[E + 0.2, h(16.0)]], sklo: SKLO, ram: DET, ramS: 0.14, pricle: RAM, parapet: false });
    K.box(G.sub(0, tA, sg < 0 ? 0 : Math.PI), -1.3, 1.3, -0.85, 0, E - 0.1, E + 0.1, DET);
    K.stit(G, a, b, h(16.4), 0.9, DET, 'pul', { tl: 0.4 });
    K.sedlo(G, -2.0, 2.0, t0, t1, h(16.4), 0.9, STRECHA, { osa: 't', presah: 0.15, stit: false });
  }
  // komíny
  for (const [s, t] of [[2.6, -2.2], [2.6, 2.4]]) K.box(G.sub(s, t), -0.4, 0.4, -0.4, 0.4, E + 2.5, h(19.0), DET, { top: '#5b5653' });

  // ===== 6) garáž s terasou na SV nároží =====
  {
    const idx = M.budovy.findIndex((b) => b.p.reduce((q, [x, y]) => q + G.st(x, y)[1], 0) / b.p.length > 7.0);   // garáž = budova severně od hlavní hmoty
    if (idx < 0) return;
    const PG = K.pudorys(idx, G), zg = K.vyskaF(G, 3.9, 8.3), top = zg + 2.9;
    K.hranol(G, PG, K.dno, top, ZED, { vicko: '#a39a8a' });
    K.rimsa(G, PG, top - 0.25, 0.25, 0.1, DET);
    const hr = K.hrany(G, PG);
    for (const e of hr) {
      if (e.L < 1) continue;
      if (e.n[1] > 0.7) K.dvere(G, e.A, e.B, e.L / 2, 2.6, zg + 2.2, { barva: '#3f7470', ram: DET, ramS: 0.15, h0: zg });
      K.balustrada(G, e.A, e.B, top, 0.95, TYRK, { krok: 0.3, sokl: false });
    }
  }
}
