// Tržiště 30 (apartmány Karlsbad Prestige, restaurace Podium): sytě žlutý nárožní dům jižně od domu Zawojski, průčelím
// do Tržiště (SZ), čelem k náměstíčku u Vřídelní kolonády (JZ) a zadní stranou nad Teplou (JV). Přízemí s výlohami
// restaurace a bílými markýzami, k řece okrový parter s pásovou rustikou, okny s mřížemi a kamenným soklem; pět pater
// s bílými šambránami a kordony, na zkoseném západním nároží hranatý arkýř přes všechna patra, k řece dvojice arkýřů.
// Hlavní římsa ~22,2 m, nad ní strmá tmavá mansarda s vikýři do všech volných stran (ortofoto: řady vikýřů) a nízký vršek.
// Podle fotek z Commons (01 průčelí a nároží z Tržiště, 02 vedle Zawojski, 03–05 říční strana), ortofota a laseru DMP 1G
// (medián 26,0 m, p98 28,4 m). Čelo k náměstíčku (JZ) nemá vlastní fotku – odhad podle uliční a říční strany.
// Rámec G: s podél ulice od S rohu (Zawojski) k Z nároží, t dovnitř bloku (k JV), h nad chodníkem.
export default function (M, K) {
  const OX = M.data.ram.x - M.ram.x, OY = M.data.ram.y - M.ram.y;
  const w = (x, y) => [x - OX, y - OY];
  const O = w(1544.74, 1023.35), ANG = Math.atan2(1011.1 - 1023.35, 1534.88 - 1544.74);
  const ul = (k) => K.vyska(O[0] + Math.cos(ANG) * k + Math.sin(ANG) * 1.5, O[1] + Math.sin(ANG) * k - Math.cos(ANG) * 1.5);
  const zs = Math.min(0, Math.min(ul(1), ul(8), ul(15)) - M.g), G = K.svet.sub(O[0], O[1], ANG, zs), DNO = Math.min(K.dno - zs, -0.5);

  const ZED = '#dfc45c', BILA = '#f2ead0', OKR = '#c49a4c', SOKL = '#8c8173', SKLO = '#3b4552', SKLO2 = '#2c343e';
  const MANS = '#474c53', VRSEK = '#555a60', MARKYZA = '#ebe6da', MRIZ = '#2f3134';
  const EP = 5.0, E = 22.2, V1 = 4.6, KM = 1.2;                    // parter, hlavní římsa, mansarda (výška, odsazení)

  const [S_, Z1, Z2, J_, V_] = K.doRamu(G, [w(1544.74, 1023.35), w(1534.88, 1011.1), w(1535.22, 1008.73), w(1545.1, 1001.75), w(1555.95, 1016.66)]);
  const P = K.ccw([S_, Z1, Z2, J_, V_]);
  K.hranol(G, P, DNO, 0.5, SOKL, { vicko: false });
  K.hranol(G, P, 0.5, E, ZED, { vicko: false });
  K.rimsa(G, P, EP - 0.45, 0.45, 0.25, BILA);
  K.rimsa(G, P, E - 0.6, 0.6, 0.55, BILA);
  for (const h of [8.9, 12.3, 15.7, 19.1]) K.rimsa(G, P, h, 0.15, 0.06, BILA);                         // kordony
  const RADY = [[6.0, 7.9], [9.4, 11.3], [12.8, 14.7], [16.2, 18.1], [19.6, 21.3]];
  const strana = (A, B, o = {}) => {
    const Le = Math.hypot(B[0] - A[0], B[1] - A[1]), n = Math.max(1, Math.round((Le - 1.0) / (o.rozestup || 2.5)));
    const poz = Array.from({ length: n }, (_, i) => 0.5 + (Le - 1.0) * (i + 0.5) / n);
    K.okna(G, A, B, { pozice: poz, pocet: n, sirka: 1.1, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.14, parapet: true, pricle: BILA, vynech: o.vynech });
    return { Le, poz };
  };
  const smer = (A, B) => { const Le = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / Le, (B[1] - A[1]) / Le]; return { Le, d, n: [d[1], -d[0]], a: Math.atan2(d[1], d[0]) }; };
  // arkýř na hraně A -> B v místě u (střed), šířka wa, vysazení p, od h0 do h1 s okny na čele a bocích
  const arkyr = (A, B, u, wa, p, h0, h1) => {
    const { d, n, a } = smer(A, B), H = G.sub(A[0] + d[0] * u, A[1] + d[1] * u, a);   // s' podél zdi, −t' ven
    K.box(H, -wa / 2, wa / 2, -p, 0, h0, h1, ZED, { top: MANS });
    K.jehlan(H, 0, -p / 2, wa * 0.45, wa * 0.2, h0 - 0.9, h0, 4, BILA, { buf: 'X', rot: Math.PI / 4 });
    K.okna(H, [-wa / 2, -p], [wa / 2, -p], { pozice: [wa / 2], pocet: 1, sirka: wa * 0.55, rady: RADY.filter(([q]) => q > h0 && q < h1), sklo: SKLO, ram: BILA, ramS: 0.12, parapet: true, od: 0.04 });
    for (const [x, y, x2, y2] of [[-wa / 2, 0, -wa / 2, -p], [wa / 2, -p, wa / 2, 0]]) K.okna(H, [x, y], [x2, y2], { pocet: 1, sirka: p * 0.5, rady: RADY.filter(([q]) => q > h0 && q < h1), sklo: SKLO, ram: null, parapet: false });
    for (const h of [8.9, 12.3, 15.7, 19.1]) K.box(H, -wa / 2 - 0.06, wa / 2 + 0.06, -p - 0.06, 0, h, h + 0.15, BILA);
  };

  // ===== průčelí do Tržiště (SZ): výlohy restaurace, markýzy
  strana(S_, Z1, { rozestup: 2.6 });
  K.okna(G, S_, Z1, { pozice: [2.2, 5.0, 7.8, 10.6, 13.4], pocet: 5, sirka: 2.2, rady: [[0.8, 3.9]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  for (const [u0, u1] of [[1.0, 6.4], [9.4, 14.8]]) K.quad('X', G, [u0, 0, 3.9], [u1, 0, 3.9], [u1, -2.2, 3.2], [u0, -2.2, 3.2], MARKYZA);
  // ===== zkosené západní nároží s arkýřem přes patra
  {
    const { Le } = smer(Z1, Z2);
    arkyr(Z1, Z2, Le / 2, Le + 0.2, 0.9, 5.6, E - 0.6);
    K.okna(G, Z1, Z2, { pozice: [Le / 2], pocet: 1, sirka: 1.4, rady: [[0.8, 3.9]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.8 });
  }
  // ===== čelo k náměstíčku u Vřídelní kolonády (JZ): odhad – výlohy a okna jako do ulice
  {
    const { poz } = strana(Z2, J_, { rozestup: 2.5 });
    K.okna(G, Z2, J_, { pozice: poz.filter((_, i) => i % 2 === 0), pocet: Math.ceil(poz.length / 2), sirka: 2.0, rady: [[0.8, 3.9]], sklo: SKLO2, ram: BILA, ramS: 0.12, parapet: false, sviti: 0.7 });
  }
  // ===== zadní strana k řece (JV): okrový parter s rustikou a mřížemi, dvě dvojice arkýřů
  {
    const { Le, d, n } = smer(J_, V_);
    K.quad('X', G, [J_[0] + n[0] * 0.05, J_[1] + n[1] * 0.05, 0.5], [V_[0] + n[0] * 0.05, V_[1] + n[1] * 0.05, 0.5], [V_[0] + n[0] * 0.05, V_[1] + n[1] * 0.05, EP - 0.45], [J_[0] + n[0] * 0.05, J_[1] + n[1] * 0.05, EP - 0.45], OKR);
    K.pasy(G, J_, V_, 0.5, EP - 0.45, 0.55, K.sv(OKR, 0.8), { od: 0.07 });
    const poz = Array.from({ length: 6 }, (_, i) => 1.5 + i * (Le - 3.0) / 5);
    K.okna(G, J_, V_, { pozice: poz, pocet: 6, sirka: 1.1, rady: [[1.3, 3.8]], sklo: SKLO, ram: MRIZ, ramS: 0.08, parapet: false, pricle: MRIZ, od: 0.1 });
    K.okna(G, J_, V_, { pozice: poz, pocet: 6, sirka: 1.0, rady: RADY, sklo: SKLO, ram: BILA, ramS: 0.13, parapet: true, vynech: [1, 4] });
    for (const u of [poz[1], poz[4]]) arkyr(J_, V_, u, 2.4, 0.7, 5.6, E - 0.6);
    void d;
  }

  // ===== mansarda: strmá spodní část po půdorysu, nízký vršek, vikýře do ulice, k náměstíčku a k řece
  const Pin = K.ccw(K.odsad(P, -KM)), Pk = K.ccw(P);
  const aw = [1, G.P(0, 0, E + V1)[1], G.P(0, 0, E)[1], 0];
  for (let i = 0; i < Pk.length; i++) { const j = (i + 1) % Pk.length; K.quad('R', G, [...Pk[i], E], [...Pk[j], E], [...Pin[j], E + V1], [...Pin[i], E + V1], MANS, aw); }
  const Pin2 = K.ccw(K.odsad(Pin, -2.2));
  for (let i = 0; i < Pin.length; i++) { const j = (i + 1) % Pin.length; K.quad('R', G, [...Pin[i], E + V1], [...Pin[j], E + V1], [...Pin2[j], E + V1 + 1.4], [...Pin2[i], E + V1 + 1.4], VRSEK, aw); }
  K.deska(G, Pin2, E + V1 + 1.4, VRSEK, { buf: 'R' });
  for (const [A, B, us] of [[S_, Z1, [2.2, 5.0, 7.8, 10.6, 13.4]], [Z2, J_, [2.5, 6.0, 9.5]], [J_, V_, [3.5, 7.0, 10.5, 14.0]]]) {
    const { d, n } = smer(A, B), a = Math.atan2(n[1], n[0]) - Math.PI / 2;
    for (const u of us) K.vikyr(G, A[0] + d[0] * u - n[0] * 0.2, A[1] + d[1] * u - n[1] * 0.2, a, 1.3, 1.4, E + 0.6, 1.8, ZED, MANS, { ram: BILA });
  }
  K.box(G, 2.0, 2.9, 8.0, 8.9, E + V1, E + V1 + 2.4, ZED, { top: '#4e4a45' });                       // komíny
  K.box(G, 9.0, 9.9, 9.5, 10.4, E + V1, E + V1 + 2.4, ZED, { top: '#4e4a45' });
}
