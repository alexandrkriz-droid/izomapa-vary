// Městská tržnice (Horova 1223), secese, Franz Drobný 1912–1913. Model podle fotek z Commons (01–07), ortofota a laseru DMP 1G.
// Rámec K.F: +s = k V (podél Horovy), +t = k S. Půdorys: podélná hala V–Z se zvonovitými (mansardovými) střechami, uprostřed
// příčná hala S–J s velkým zvonovitým štítem do jižního náměstí, na křížení lucerna s měděnou bání. Na Z konci podélné haly
// zvonovitý štít s nápisem a věžičkou, na S boční loď s vikýři se segmentovými štíty, na J nízká křídla (JZ s vikýři, JV s plochou střechou).
// Výšky podle laseru: hřebeny hal ~15,5 m (max 15,6 m), štít příčné haly ~16 m, báň ~21 m (laser ji míjí), křídla 6–7 m.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e8dab4', ZED2 = '#dccb9f', ORN = '#f3ead2', SOKL = '#9e9482', TASKY = '#7f4a39', TASKY2 = '#6e4033';
  const PLOCHA = '#7d8285', MED = '#62786f', SKLO = '#4c5a69', SKLO2 = '#33404d', TMAVA = '#4a4744';

  const zedAB = (G, A, B, h0, h1, col) => K.quad('X', G, [...A, h0], [...B, h0], [...B, h1], [...A, h1], col);
  const pas = (G, A, B, h, v, od, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), n = [(B[1] - A[1]) / L, -(B[0] - A[0]) / L];
    const Q = (P, k, z) => [P[0] + n[0] * k, P[1] + n[1] * k, z];
    K.quad('X', G, Q(A, od, h), Q(B, od, h), Q(B, od, h + v), Q(A, od, h + v), col);
    K.quad('X', G, Q(A, 0, h + v), Q(B, 0, h + v), Q(B, od, h + v), Q(A, od, h + v), col);
  };
  // zvonovitý (secesní mansardový) průřez: [podíl poloviny šířky od osy, podíl výšky]
  const ZVON = [[1, 0], [0.97, 0.3], [0.9, 0.55], [0.78, 0.74], [0.58, 0.87], [0.3, 0.96], [0, 1]];
  // hala v rámci G (osa podél s, t = 0 uprostřed): zdi do okapu h, zvonovitá střecha výšky v, štíty na koncích (o.stit0 / o.stit1)
  const hala = (G, s0, s1, hw, h, v, o = {}) => {
    const pr = ZVON.map(([a, b]) => [a * hw, h + b * v]);
    const p = 0.35;
    for (const sg of [1, -1]) for (let i = 0; i + 1 < pr.length; i++) {
      const [ta, za] = pr[i], [tb, zb] = pr[i + 1], ea = i === 0 ? p : 0;
      const A0 = [s0 - 0.3, sg * (ta + ea), za - (i === 0 ? 0.2 : 0)], A1 = [s1 + 0.3, sg * (ta + ea), za - (i === 0 ? 0.2 : 0)];
      const B0 = [s0 - 0.3, sg * tb, zb], B1 = [s1 + 0.3, sg * tb, zb];
      if (sg > 0) K.quad('R', G, A1, A0, B0, B1, o.krytina || TASKY); else K.quad('R', G, A0, A1, B1, B0, o.krytina || TASKY);
    }
    if (o.zdi !== false) for (const sg of [1, -1]) zedAB(G, sg > 0 ? [s1, hw] : [s0, -hw], sg > 0 ? [s0, hw] : [s1, -hw], K.dno, h, ZED);
    // štíty: profil ve svislé rovině čela (u od A = [s, +hw] k B = [s, −hw]) – zeď až nahoru
    const stit = (s, ven) => {
      const A = [s, ven < 0 ? hw : -hw], B = [s, ven < 0 ? -hw : hw];
      const prof = [[0, K.dno], ...ZVON.map(([a, b]) => [hw - a * hw, h + b * v]), ...ZVON.slice(0, -1).reverse().map(([a, b]) => [hw + a * hw, h + b * v]), [2 * hw, K.dno]];
      K.profil(G, A, B, prof, 0.4, ZED, { od: -0.4, bok: ORN });
      K.lem(G, A, B, prof.slice(1, -1), ORN, 0.25, 0.75, -0.3);
      return [A, B];
    };
    return { s0: o.stit0 ? stit(s0, -1) : null, s1: o.stit1 ? stit(s1, 1) : null };
  };
  // segmentový (secesní) vikýř: čelo na zdi A -> B v místě u, šířka w, od výšky h, výška čela v
  const vikyr = (G, s, t, a, w, d, h, v, pocet) => {
    const H = G.sub(s, t, a);                                   // v H: čelo v t = 0 hledí do −t
    K.box(H, -w / 2, w / 2, 0, d, h, h + v, ZED);
    K.stit(H, [-w / 2, -0.02], [w / 2, -0.02], h + v, w * 0.28, ZED, 'pul', { tl: 0.35, lem: ORN });
    K.okna(H, [-w / 2, -0.4], [w / 2, -0.4], { rady: [[h + 0.4, h + v - 0.3]], pocet, sirka: Math.min(1.0, w / (pocet + 1)), okraj: 0.6, sklo: SKLO, ram: ORN, ramS: 0.1, parapet: false });
    K.sedlo(H, -w / 2 - 0.1, w / 2 + 0.1, -0.1, d, h + v, w * 0.28, TASKY, { osa: 't', presah: 0.15, stit: false });
  };
  // malý „volský“ vikýř v ploše střechy (bílé vlnky na ortofotu)
  const volske = (G, s, t, a, h) => {
    const H = G.sub(s, t, a);
    K.box(H, -0.9, 0.9, 0, 1.2, h, h + 0.7, ORN);
    K.okna(H, [-0.9, -0.02], [0.9, -0.02], { rady: [[h + 0.1, h + 0.55]], pocet: 1, sirka: 1.2, oblouk: 'seg', sklo: SKLO, ram: null, parapet: false });
    K.sedlo(H, -1.0, 1.0, -0.1, 1.3, h + 0.7, 0.45, TASKY2, { osa: 't', presah: 0.1, stit: false });
  };

  // ===== 1) podélná hala V–Z (západní část širší, východní užší – ortofoto) =====
  const GZ = F.sub(0, 1.5), GV = F.sub(0, 4.5);
  const hz = hala(GZ, -30, -8, 10.5, 8.0, 7.5, { stit0: true });
  hala(GV, 12, 30, 7.5, 8.0, 7.0, { stit1: true });
  hala(GZ, -8, 12, 10.5, 8.0, 7.5, { zdi: false });
  // západní štít: okna ve 3 úrovních, nápis, věžička se stříškou na vrcholu (foto 01, 06, 07)
  {
    const [A, B] = hz.s0;
    K.okna(GZ, A, B, { rady: [[1.0, 3.6]], pocet: 7, sirka: 1.4, okraj: 2.0, sklo: SKLO, ram: ORN, ramS: 0.14, parapet: false, od: 0.05 });
    K.okna(GZ, A, B, { rady: [[5.0, 8.0]], pocet: 7, sirka: 1.0, okraj: 3.2, oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, od: 0.05 });
    K.okna(GZ, A, B, { rady: [[11.4, 12.4]], pocet: 5, sirka: 0.8, okraj: 6.6, oblouk: 'pul', sklo: SKLO, ram: ORN, ramS: 0.1, parapet: false, od: 0.05 });
    K.box(GZ.sub(-30.1, 0), -0.1, 0.05, -5.5, 5.5, 9.6, 10.2, '#8a7a5a');           // nápis MĚSTSKÁ TRŽNICE
    pas(GZ, A, B, 4.3, 0.35, 0.25, ORN);
    K.vez(GZ, -29.2, 0, 1.6, 1.6, 15.0, 17.2, ZED, { okna: { rady: [[15.5, 16.7]], sklo: SKLO2, ram: null, parapet: false } });
    K.jehlan(GZ, -29.2, 0, 1.35, 0.3, 17.2, 18.4, 8, TMAVA, { rot: Math.PI / 8 });
    K.jehlan(GZ, -29.2, 0, 0.3, 0.02, 18.4, 19.8, 8, TMAVA, { rot: Math.PI / 8 });
  }
  // volské vikýře v obou svazích podélné haly
  for (let s = -26; s <= 27; s += 4.4) {
    if (s > -9.5 && s < 13.5) continue;
    const G = s < 0 ? GZ : GV, hw = s < 0 ? 10.5 : 7.5, v = s < 0 ? 7.5 : 7.0, hv = 8.0 + 0.58 * v - 0.25;
    volske(G, s, -hw * 0.88, 0, hv);
    volske(G, s, hw * 0.88, Math.PI, hv);
  }

  // ===== 2) severní boční loď s vikýři (pultová střecha k hale) =====
  {
    const t0 = 12, t1 = 21;
    const P = [[-30, t0], [30, t0], [30, t1], [-30, t1]];
    K.hranol(F, P, K.dno, 5.6, ZED, { vicko: false });
    K.okna(F, [30, t1], [-30, t1], { rady: [[1.2, 4.2]], rozestup: 3.0, sirka: 1.5, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    K.okna(F, [-30, t0], [-30, t1], { rady: [[1.2, 4.2]], pocet: 2, sirka: 1.5, okraj: 2, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false });
    pas(F, [30, t1], [-30, t1], 5.3, 0.45, 0.45, ORN);
    pas(F, [-30, t0], [-30, t1], 5.3, 0.45, 0.45, ORN);
    K.quad('R', F, [-30.3, t1 + 0.4, 5.5], [30.3, t1 + 0.4, 5.5], [30.3, t0, 8.4], [-30.3, t0, 8.4], TASKY);
    K.quad('X', F, [-30, t1, 5.6], [-30, t0, 8.4], [-30, t0, 5.6], [-30, t0, 5.6], ZED);
    K.tri('X', F, [-30, t1, 5.6], [-30, t0, 5.6], [-30, t0, 8.4], ZED);
    for (let s = -25; s <= 26; s += 7.2) vikyr(F.sub(0, 0, Math.PI), -s, -(t1 - 1.6), 0, 4.2, 2.4, 5.4, 2.4, 3);
  }

  // ===== 3) příčná hala S–J s velkým zvonovitým štítem do náměstí (foto 03, 04) =====
  const GP = F.sub(2, -4.5, Math.PI / 2);                       // s = k S (F.t + 4.5), t = k Z
  const hp = hala(GP, -16.1, 10.5, 10.0, 9.5, 6.6, { stit0: true });
  {
    const [A, B] = hp.s0;                                       // čelo do jihu, u = 0 na západě (t = +10)
    // vysoká okna sledující štít (7 os), nízká okna v přízemí, portál a dvě stříšky
    const osy = [-7.4, -5.0, -2.5, 0, 2.5, 5.0, 7.4], vrsek = [9.2, 11.6, 13.0, 13.6, 13.0, 11.6, 9.2];
    osy.forEach((x, i) => {
      const u = 10 - x, top = vrsek[i];
      if (i !== 3) K.okna(GP, A, B, { pozice: [u], pocet: 1, sirka: 1.6, rady: [[4.6, top]], sklo: SKLO, ram: ORN, ramS: 0.15, parapet: false, pricle: true, od: 0.05 });
      if (i !== 3) K.okna(GP, A, B, { pozice: [u], pocet: 1, sirka: 1.5, rady: [[1.2, 3.6]], sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, od: 0.05 });
    });
    K.okna(GP, A, B, { pozice: [10], pocet: 1, sirka: 1.8, rady: [[7.6, 13.4]], sklo: SKLO, ram: ORN, ramS: 0.15, parapet: false, pricle: true, od: 0.05 });
    K.dvere(GP, A, B, 10, 2.6, 3.4, { barva: '#3b322b', ram: ORN, od: 0.05 });
    K.stit(GP.sub(-16.5, 0, -Math.PI / 2), [-2.3, 0], [2.3, 0], 3.6, 1.5, ZED, 'pul', { tl: 0.5, lem: ORN });   // portál s kartuší
    for (const x of [-5.0, 5.0]) {                              // stříšky nad bočními vchody
      const G = GP.sub(-16.1, x, 0);
      K.box(G, -2.6, 0.0, -1.4, 1.4, 3.4, 3.6, TMAVA);
      K.sedlo(G, -2.6, 0, -1.4, 1.4, 3.6, 0.9, TMAVA, { osa: 's', presah: 0.1, stit: false, tasky: false });
      for (const q of [-1.2, 1.2]) K.box(G, -2.5, -2.4, q - 0.05, q + 0.05, 0, 3.4, TMAVA);
    }
    // obě boční zdi příčné haly nad křídly: řada oken
    for (const sg of [1, -1]) K.okna(GP, sg > 0 ? [10.5, 10] : [-16.1, -10], sg > 0 ? [-16.1, 10] : [10.5, -10], { rady: [[7.2, 8.9]], rozestup: 2.6, sirka: 1.2, okraj: 1.5, sklo: SKLO, ram: ORN, parapet: false });
  }

  // ===== 4) lucerna s bání na křížení (ortofoto: osmiboká báň u severní strany příčné haly) =====
  {
    const ls = 2, lt = 7.5, r = 2.4, G = F.sub(ls, lt);
    const okt = Array.from({ length: 8 }, (_, i) => [Math.cos((i + 0.5) / 8 * Math.PI * 2) * r, Math.sin((i + 0.5) / 8 * Math.PI * 2) * r]);
    K.hranol(G, okt, 13.0, 17.4, ZED, { vicko: false });
    for (const e of K.hrany(G, okt)) K.okna(G, e.A, e.B, { rady: [[15.0, 16.8]], pocet: 1, sirka: 0.9, oblouk: 'pul', sklo: SKLO2, ram: null, parapet: false });
    K.rimsa(G, okt, 14.3, 0.25, 0.7, ORN);                       // ochoz
    const okt2 = okt.map(([a, b]) => [a * 1.28, b * 1.28]);
    for (let i = 0; i < 8; i++) K.balustrada(G, okt2[i], okt2[(i + 1) % 8], 14.55, 0.85, TMAVA, { krok: 0.5, sokl: false });
    K.rimsa(G, okt, 17.2, 0.3, 0.3, ORN);
    K.rotace(G, 0, 0, 17.5, [[r * 1.08, 0], [r * 1.02, 0.6], [r * 0.85, 1.5], [r * 0.55, 2.3], [r * 0.2, 2.75], [0.15, 2.85]], 8, MED, { rot: Math.PI / 8 });
    K.valec(G, 0, 0, 0.35, 20.3, 20.9, 8, MED);
    K.koule(G, 0, 0, 20.9, 0.22, '#b9a35e');
    K.box(G, -0.04, 0.04, -0.04, 0.04, 21.3, 22.2, TMAVA);
  }

  // ===== 5) jižní křídla =====
  // JZ: přízemní křídlo s nízkou mansardou a segmentovými vikýři (foto 01, 06, 07)
  {
    const s0 = -32.7, s1 = -8, t0 = -20.6, t1 = -9, H = 6.2;
    K.hranol(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], K.dno, H, ZED, { vicko: false });
    K.hranol(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], K.dno, 0.9, SOKL, { vicko: false });
    K.okna(F, [s0, t0], [s1, t0], { rady: [[1.3, 4.6]], rozestup: 2.7, sirka: 1.6, okraj: 1.4, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, pricle: true });
    K.okna(F, [s0, t1], [s0, t0], { rady: [[1.3, 4.6]], rozestup: 2.7, sirka: 1.6, okraj: 1.4, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, pricle: true });
    K.rimsa(F, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], H - 0.45, 0.45, 0.5, ORN);
    K.mansarda(F, s0, s1, t0, t1, H, 2.4, 1.6, 0.8, TASKY, { horni: PLOCHA });
    for (const s of [-27.5, -19.5, -12.5]) vikyr(F, s, t0 + 1.2, 0, 4.4, 2.2, H + 0.2, 2.5, 3);
  }
  // JV: přízemní křídlo s plochou střechou a zábradlím (foto 04 vpravo, ortofoto šedá plocha)
  {
    const s0 = 12, s1 = 32.7, t0 = -20.6, t1 = -3, H = 6.8;
    const P = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]];
    K.hranol(F, P, K.dno, H, ZED, { vicko: PLOCHA });
    K.hranol(F, P, K.dno, 0.9, SOKL, { vicko: false });
    K.okna(F, [s0, t0], [s1, t0], { rady: [[1.6, 4.9]], rozestup: 2.9, sirka: 1.9, okraj: 1.4, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, pricle: true });
    K.okna(F, [s1, t0], [s1, t1], { rady: [[1.6, 4.9]], rozestup: 2.9, sirka: 1.9, okraj: 1.4, sklo: SKLO, ram: ORN, ramS: 0.12, parapet: false, pricle: true });
    K.rimsa(F, P, H - 0.5, 0.5, 0.45, ORN);
    K.balustrada(F, [s0 + 0.3, t0 + 0.3], [s1 - 0.3, t0 + 0.3], H, 0.9, TMAVA, { krok: 0.5, sokl: false });
    K.box(F, 15, 27, -8.6, -5.5, H, H + 1.2, '#8b8f92');      // technika na střeše (ortofoto)
  }
  // nízký sokl celé haly
  K.hranol(F, [[-30, -9], [-8, -9], [-8, 12], [-30, 12]], K.dno, 0.9, SOKL, { vicko: false });
}
