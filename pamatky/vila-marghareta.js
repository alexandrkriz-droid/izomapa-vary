// Vila Marghareta (U Imperiálu 1048), Josef Waldert, novorenesance s hrázděnými/dřevěnými štíty.
// Podle fotek z Commons (03 jižní zahradní průčelí, 04 nároží JV s kruhovou věží, 05 JZ), ortofota a laseru DMP 1G
// (medián 10,7 m, p98 15,7 m = plochý vršek střechy; věže laser mine, výšky z fotek).
// Rámec K.F: +s = k západu (ZSZ), −s = k východu, +t = k jihu (zahrada, k divákovi), −t = k severu (svah).
// Jižní průčelí zleva (západ): lodžie s arkádami a za nimi hranolová věž s mansardovou jehlancovou střechou, uprostřed
// trojboký arkýř s balkony a velký štít s dřevěným (oranžovým) bedněním, vpravo menší vikýř a kruhová nárožní věž s kuželem.
export default function (M, K) {
  const F = K.F;
  const ZED = '#e9e5db', ZED2 = '#dcd7cb', SVET = '#f3f0e8', SOKL = '#b9b4a8', BRIDL = '#4f565f', BRIDL2 = '#5b626b';
  const DREVO = '#a3603b', SKLO = '#46525f', SKLO2 = '#2f3843', KOV = '#2e2d2c', KOMIN = '#d8cfbd';
  const E = 11.2, HM = 15.6, P1 = 3.6, P2 = 7.4;
  const RADY = [[1.0, 2.6], [4.3, 6.5], [8.0, 10.1]];

  const P = K.pudorys(0, F, 0.3);

  // ===== 1) hmota: sokl, rustikované přízemí, bílá patra =====
  K.hranol(F, P, K.dno, 0.5, SOKL, { vicko: false });
  K.hranol(F, P, 0.5, P1, ZED2, { vicko: false });
  K.hranol(F, P, P1, E, ZED, { vicko: false });
  K.rimsa(F, P, P1 - 0.1, 0.25, 0.15, SVET);
  K.rimsa(F, P, P2 - 0.1, 0.18, 0.1, SVET);
  K.rimsa(F, P, E - 0.45, 0.45, 0.5, SVET);

  const jeLodzie = (e) => { const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2]; return m[1] > 8 && m[0] > 4.6; };
  const jeArkyr = (e) => { const m = [(e.A[0] + e.B[0]) / 2, (e.A[1] + e.B[1]) / 2]; return m[1] > 9.2 || (m[1] > 8.6 && m[0] > -1 && m[0] < 4.8 && e.L < 2.5); };
  for (const e of K.hrany(F, P)) {
    if (e.L < 1.5) continue;
    const vid = e.divak > -0.3;
    if (vid && e.L > 2.5) K.pasy(F, e.A, e.B, 0.5, P1, 0.45, K.sv(ZED2, 0.88));
    if (jeLodzie(e)) continue;
    const zp = { rozestup: 2.5, sirka: 1.0, okraj: 0.8, sklo: SKLO, ram: vid ? SVET : null, ramS: 0.14, parapet: vid, pricle: vid ? SVET : false };
    if (e.L < 3.4) { delete zp.rozestup; zp.pocet = 1; zp.okraj = 0.4; }
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[0]], sirka: 0.9, pricle: false });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[1]] });
    K.okna(F, e.A, e.B, { ...zp, rady: [RADY[2]] });
  }

  // ===== 2) jižní průčelí: lodžie s arkádami (západní část), arkýř s balkony =====
  {
    const A = [9.7, 9.0], B = [4.8, 9.0];                          // líc lodžií (zeď A -> B, vnějšek +t)
    const dark = '#3b3c40';
    K.okna(F, A, B, { pocet: 2, sirka: 1.7, okraj: 0.6, rady: [[4.2, 6.2]], oblouk: 'pul', sklo: SKLO2, ram: SVET, ramS: 0.18, parapet: false });
    K.okna(F, A, B, { pocet: 2, sirka: 1.8, okraj: 0.55, rady: [[7.6, 9.6]], oblouk: 'pul', sklo: dark, ram: SVET, ramS: 0.2, parapet: false, sviti: 0.15 });
    K.okna(F, A, B, { pocet: 2, sirka: 1.0, okraj: 1.0, rady: [RADY[0]], sklo: SKLO, ram: SVET, parapet: false });
    K.sloupy(F, [7.25, 9.15], [7.25, 9.15], 1, P2, 10.4, 0.16, SVET);
  }
  // balkony v úrovni pater podél jižního průčelí a kolem arkýře
  const ARK = [[-0.6, 9.0], [0.3, 10.25], [3.9, 10.3], [4.8, 9.0]];
  for (const h of [P1, P2]) {
    K.box(F, 4.8, 9.9, 9.0, 9.75, h - 0.25, h, SVET);
    K.balustrada(F, [9.9, 9.75], [4.8, 9.75], h, 0.9, SVET, { krok: 0.3 });
    K.box(F, -4.4, -0.6, 9.0, 9.75, h - 0.25, h, SVET);
    K.balustrada(F, [-0.6, 9.75], [-4.4, 9.75], h, 0.9, SVET, { krok: 0.3 });
    const AO = [[-1.2, 9.0], [-0.05, 10.85], [4.15, 10.9], [5.4, 9.0]];
    K.deska(F, AO, h, SVET);
    for (let i = 0; i < 3; i++) K.balustrada(F, AO[i], AO[i + 1], h, 0.9, SVET, { krok: 0.3 });
  }
  // arkýř: plochá střecha s balkonem před štítem
  K.deska(F, [[-0.9, 9.0], [0.15, 10.55], [4.05, 10.6], [5.1, 9.0]], E, BRIDL2, { buf: 'R' });
  K.balustrada(F, [0.15, 10.55], [4.05, 10.6], E, 0.8, SVET, { krok: 0.3 });

  // ===== 3) střecha: strmá s plochým vrškem (laser p98 15,7 m) =====
  const R = K.ccw([[12.6, -7.2], [12.6, 1.3], [9.7, 1.3], [9.7, 9.0], [-5.3, 9.0], [-5.3, 1.4], [-12.6, 1.4], [-12.6, -7.0]]);
  const RI = K.odsad(R, -3.2), RO = K.odsad(R, 0.45);
  const awR = [1, F.P(0, 0, HM)[1], F.P(0, 0, E)[1], 0];
  for (let i = 0; i < R.length; i++) {
    const j = (i + 1) % R.length;
    K.quad('R', F, [...RO[i], E - 0.3], [...RO[j], E - 0.3], [...RI[j], HM], [...RI[i], HM], BRIDL, awR);
  }
  K.deska(F, RI, HM, BRIDL2, { buf: 'R' });
  for (const e of K.hrany(F, RI)) if (e.L > 2) K.balustrada(F, e.A, e.B, HM, 0.45, KOV, { krok: 0.55, sokl: false });

  // kulaté okénko (okulus) na zdi A -> B v místě u, střed ve výšce h
  const okulus = (A, B, u, h, r) => {
    const kruh = (rr) => Array.from({ length: 12 }, (_, i) => [u + Math.cos(i / 12 * Math.PI * 2) * rr, h + Math.sin(i / 12 * Math.PI * 2) * rr]);
    K.profil(F, A, B, kruh(r + 0.14), 0.06, SVET, { od: 0.02 });
    K.profil(F, A, B, kruh(r), 0.04, SKLO, { od: 0.07 });
  };
  // hlavní štít nad arkýřem (jih)
  {
    const s0 = -1.4, s1 = 5.6, sc = (s0 + s1) / 2, w = s1 - s0, v = 5.2;
    K.sedlo(F, s0, s1, 1.0, 9.0, E, v, BRIDL, { osa: 't', presah: 0.55, stit: ZED });
    const A = [s1, 9.0], B = [s0, 9.0];
    K.okna(F, A, B, { pocet: 2, sirka: 1.0, okraj: 2.0, rady: [[E + 0.4, E + 2.3]], sklo: SKLO, ram: SVET, ramS: 0.12, parapet: false, pricle: SVET });
    okulus(A, B, w / 2, E + 3.4, 0.42);
    // bednění v rovině t = 9.55
    const G2 = F.sub(sc, 0, 0);
    const tf = 9.55, ww = w + 1.1, hE = E - 0.55 * v / (w / 2);
    K.tram(G2, [ww / 2, tf, hE], [0, tf, E + v], 0.32, 0.5, DREVO);
    K.tram(G2, [-ww / 2, tf, hE], [0, tf, E + v], 0.32, 0.5, DREVO);
    for (const k of [-1, 1]) {
      K.tram(G2, [k * w * 0.46, tf - 0.15, E - 1.0], [k * w * 0.4, tf - 0.15, E + 0.5], 0.22, 0.3, DREVO);
      K.tram(G2, [k * w * 0.18, tf, E + v * 0.66], [k * w * 0.06, tf, E + v * 0.9], 0.16, 0.2, DREVO);
    }
    K.box(G2, -0.12, 0.12, tf - 0.2, tf + 0.1, E + v, E + v + 0.9, BRIDL);   // špička
  }
  // východní štít (fotka 04 vpravo)
  {
    const t0 = -6.6, t1 = 0.2, tc = (t0 + t1) / 2, w = t1 - t0, v = 4.3;
    K.sedlo(F, -12.6, -7.0, t0, t1, E, v, BRIDL, { presah: 0.45, valba: [0, 2.5], stit: ZED });
    K.okna(F, [-12.6, t1], [-12.6, t0], { pocet: 2, sirka: 0.9, okraj: 2.0, rady: [[E + 0.4, E + 2.1]], sklo: SKLO, ram: SVET, ramS: 0.12, parapet: false });
    const sf = -13.1, hE = E - 0.45 * v / (w / 2);
    K.tram(F, [sf, t0 - 0.45, hE], [sf, tc, E + v], 0.3, 0.45, DREVO);
    K.tram(F, [sf, t1 + 0.45, hE], [sf, tc, E + v], 0.3, 0.45, DREVO);
  }
  // malý vikýř se štítkem vpravo od hlavního štítu
  K.vikyr(F, -3.0, 8.3, 0, 1.8, 1.8, E - 0.2, 2.0, ZED, BRIDL, { ram: SVET });
  // vikýře na severu a západě (odvrácené, jednoduše)
  K.vikyr(F, 4.0, -6.8, Math.PI, 1.6, 1.8, E - 0.2, 1.8, ZED, BRIDL, { ram: SVET });
  K.vikyr(F, 12.2, -3.0, -Math.PI / 2, 1.6, 1.8, E - 0.2, 1.8, ZED, BRIDL, { ram: SVET });

  // ===== 4) hranolová věž za lodžiemi (mansardová jehlancová střecha s hřebínkem) =====
  {
    const s = 7.2, t = 4.6, w = 3.8, H0 = HM - 1.0, H1 = HM + 0.6;
    K.box(F.sub(s, t), -w / 2, w / 2, -w / 2, w / 2, E, H1, ZED);
    const Q = [[s - w / 2, t - w / 2], [s + w / 2, t - w / 2], [s + w / 2, t + w / 2], [s - w / 2, t + w / 2]];
    for (const e of K.hrany(F, Q)) if (e.divak > -0.3) K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.8, rady: [[H0 + 0.1, H1 - 0.4]], sklo: SKLO, ram: SVET, ramS: 0.1, parapet: false });
    K.rimsa(F, Q, H1 - 0.3, 0.35, 0.3, SVET);
    const r0 = (w / 2 + 0.35) * Math.SQRT2, r1 = 0.75 * Math.SQRT2, H2 = H1 + 3.6;
    K.jehlan(F, s, t, r0, r1, H1, H2, 4, BRIDL, { vicko: BRIDL2 });
    K.vikyr(F, s, t + 1.7, 0, 0.9, 1.0, H1 + 0.5, 1.2, ZED, BRIDL, { ram: SVET });
    const T = [[s - 0.75, t - 0.75], [s + 0.75, t - 0.75], [s + 0.75, t + 0.75], [s - 0.75, t + 0.75]];
    for (let i = 0; i < 4; i++) K.balustrada(F, T[i], T[(i + 1) % 4], H2, 0.5, KOV, { krok: 0.3, sokl: false });
  }

  // ===== 5) kruhová nárožní věž na JV s kuželovou střechou =====
  {
    const s = -7.35, t = 6.5, r = 1.95, n = 12, H1 = E + 2.2;
    K.valec(F, s, t, r, K.dno, P1, n, ZED2, { vicko: false });
    K.valec(F, s, t, r, P1, H1, n, ZED, { vicko: false });
    const O = Array.from({ length: n }, (_, i) => [s + Math.cos((i + 0.5) / n * Math.PI * 2) * r, t + Math.sin((i + 0.5) / n * Math.PI * 2) * r]);
    for (const e of K.hrany(F, O)) {
      if (e.divak < -0.2 || (e.A[0] + e.B[0]) / 2 > s + 0.5 && (e.A[1] + e.B[1]) / 2 < t) continue;
      const k = Math.round(e.i) % 2;
      if (k) continue;
      K.okna(F, e.A, e.B, { pocet: 1, sirka: 0.55, okraj: 0.1, rady: [RADY[1], RADY[2], [E + 0.2, E + 1.6]], sklo: SKLO, ram: null, parapet: false, od: 0.03 });
    }
    K.rimsa(F, O, P1 - 0.1, 0.25, 0.15, SVET);
    K.rimsa(F, O, E - 0.45, 0.45, 0.4, SVET);
    K.rimsa(F, O, H1 - 0.35, 0.35, 0.35, SVET);
    K.jehlan(F, s, t, r + 0.4, 0, H1, H1 + 6.4, n, BRIDL, { rot: 0 });
    K.vikyr(F, s + 0.25, t + 1.45, 0, 0.7, 0.9, H1 + 1.0, 1.0, ZED, BRIDL, { ram: SVET });
    K.koule(F, s, t, H1 + 6.3, 0.16, '#6e6a62');
    K.box(F.sub(s, t), -0.04, 0.04, -0.04, 0.04, H1 + 6.6, H1 + 7.6, KOV);
  }

  // komíny
  for (const [s, t] of [[1.0, -2.0], [-3.5, 3.5], [8.5, -3.5], [-9.5, -3.0]]) K.box(F.sub(s, t), -0.4, 0.4, -0.45, 0.45, HM - 0.4, HM + 1.4, KOMIN, { top: '#4e4a45' });
  // vstupní schodiště na západě lodžie (fotka 03 vlevo dole)
  K.schody(F, 11.3, 9.8, 7.6, 9.0, 0, 1.0, 5, SOKL);
}
